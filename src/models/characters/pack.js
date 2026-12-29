// Stores a finished character in one small compressed file and reads it back (same code in the browser and in Node).
// Layout after gunzip: uint32 header length, JSON header, padding to 4 bytes, then the arrays the header points to.
const KINDS = { Float32Array, Uint32Array, Uint16Array, Uint8Array, Int8Array, Int16Array };
const squeeze = (bytes, stream) => new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer();

// Smaller types for storage: positions 0.01 mm steps, normals 1/127, uv 1/2048, weights 1/255, colours 1/128.
const STORE = {
  positions: [Int16Array, 1e5 / 1, 3], normals: [Int8Array, 127, 3], uvs: [Int16Array, 2048, 2], colors: [Uint8Array, 128, 3],
  skinWeights: [Uint8Array, 255, 4], skinIndices: [Uint8Array, 1, 4], indices: [Uint32Array, 1, 3],
};
const OUT = { skinIndices: Uint16Array, indices: Uint32Array };

export async function pack(model) {
  const chunks = [], header = { ...model, parts: [] };
  let at = 0;
  for (const part of model.parts) {
    const p = { name: part.name, material: part.material, position: part.position, rotation: part.rotation, arrays: {} };
    for (const [k, [Kind, scale, n]] of Object.entries(STORE)) {
      if (!part[k]) continue;
      const src = part[k], off = [];
      if (k === 'positions' || k === 'uvs') for (let c = 0; c < n; c++) { // stored around the middle, so the whole body fits 16 bits
        let lo = Infinity, hi = -Infinity; for (let i = c; i < src.length; i += n) { lo = Math.min(lo, src[i]); hi = Math.max(hi, src[i]); }
        off.push((lo + hi) / 2);
        if (k === 'positions' && (hi - lo) / 2 * scale > 32767) p.coarse = true;
      }
      const s = k === 'positions' && p.coarse ? scale / 4 : scale, data = new Kind(src.length);
      for (let i = 0; i < src.length; i++) {
        const v = Math.round((src[i] - (off[i % n] ?? 0)) * s);
        data[i] = v; if (data[i] !== v) throw new Error(`${part.name}.${k}: ${src[i]} does not fit`);
      }
      const bytes = new Uint8Array(data.buffer), room = Math.ceil(bytes.length / 4) * 4, padded = new Uint8Array(room); padded.set(bytes);
      p.arrays[k] = { kind: Kind.name, at, length: data.length, scale: s, ...(off.length && { off }) };
      chunks.push(padded); at += room;
    }
    delete p.coarse; header.parts.push(p);
  }
  const json = new TextEncoder().encode(JSON.stringify(header)), start = Math.ceil((4 + json.length) / 4) * 4, all = new Uint8Array(start + at);
  new DataView(all.buffer).setUint32(0, json.length, true); all.set(json, 4);
  let o = start; for (const c of chunks) { all.set(c, o); o += c.length; }
  return new Uint8Array(await squeeze(all, new CompressionStream('gzip')));
}

export async function unpack(bytes) {
  const buf = await squeeze(bytes, new DecompressionStream('gzip')), n = new DataView(buf).getUint32(0, true);
  const model = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), start = Math.ceil((4 + n) / 4) * 4;
  for (const part of model.parts) {
    for (const [k, a] of Object.entries(part.arrays)) {
      const src = new KINDS[a.kind](buf, start + a.at, a.length), w = STORE[k][2], out = new (OUT[k] ?? Float32Array)(a.length);
      for (let i = 0; i < out.length; i++) out[i] = src[i] / a.scale + (a.off ? a.off[i % w] : 0);
      if (k === 'normals' || k === 'skinWeights') for (let i = 0; i < out.length; i += w) { // undo the rounding
        let s = 0; for (let c = 0; c < w; c++) s += k === 'normals' ? out[i + c] ** 2 : out[i + c];
        if (k === 'normals') s = Math.sqrt(s); for (let c = 0; c < w; c++) out[i + c] /= s;
      }
      part[k] = out;
    }
    delete part.arrays;
  }
  return model;
}
