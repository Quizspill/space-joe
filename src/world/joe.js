// Turns the characters modeller's Joe (bones, skinned parts, clips) into a three.js figure.
import * as THREE from 'three';

const BLEND = 0.2; // seconds from one movement to the next

export function createFigure(data, kit, lamps) {
  const group = new THREE.Group(), bones = data.bones.map(({ name, position, rotation = [0, 0, 0, 1] }) => {
    const bone = new THREE.Bone();
    bone.name = name;
    bone.position.set(...position);
    bone.quaternion.set(...rotation);
    return bone;
  });
  data.bones.forEach(({ parent }, i) => (parent < 0 ? group : bones[parent]).add(bones[i]));
  group.updateMatrixWorld(true);
  const eyeHeight = bones.find((b) => b.name === 'eye_l')?.getWorldPosition(new THREE.Vector3()).y;
  const skeleton = new THREE.Skeleton(bones), meshes = [];
  for (const part of data.parts) {
    const geometry = kit.geometry(part);
    geometry.setAttribute('skinIndex', new THREE.BufferAttribute(part.skinIndices, 4));
    geometry.setAttribute('skinWeight', new THREE.BufferAttribute(part.skinWeights, 4));
    if (part.colors) geometry.setAttribute('color', new THREE.BufferAttribute(part.colors, 3));
    const mesh = new THREE.SkinnedMesh(geometry, kit.material(part, lamps));
    mesh.name = part.name;
    mesh.visible = !data.footwear?.socks.includes(part.name); // shoes on while he is up
    mesh.castShadow = mesh.receiveShadow = !kit.defs[part.material].transparent;
    mesh.frustumCulled = false; // his bounds move with his bones; he is nearly always in view anyway
    mesh.bind(skeleton, new THREE.Matrix4());
    group.add(mesh);
    meshes.push({ mesh, part, head: /^(head|hair|eye|cornea|teeth)/.test(part.name) });
  }

  const mixer = new THREE.AnimationMixer(group), actions = {};
  for (const clip of data.clips ?? []) {
    const tracks = clip.tracks.flatMap(({ bone, times, rotations, positions }) => [
      ...(rotations ? [new THREE.QuaternionKeyframeTrack(`${bone}.quaternion`, times, rotations)] : []),
      ...(positions ? [new THREE.VectorKeyframeTrack(`${bone}.position`, times, positions)] : []),
    ]);
    const action = mixer.clipAction(new THREE.AnimationClip(clip.name, clip.duration, tracks));
    if (!clip.loop) { action.setLoop(THREE.LoopOnce, 1); action.clampWhenFinished = true; }
    actions[clip.name] = { action, speed: clip.speed };
  }

  const byName = Object.fromEntries(bones.map((b) => [b.name, b]));

  let current = null;
  return {
    group, bones, eyeHeight,
    /** speed: for the walk in m/s, played at the pace at which the feet do not slide. For the other clips 1 = as made. */
    play(name, speed) {
      const next = actions[name];
      if (!next) return;
      next.action.timeScale = (speed ?? next.speed ?? 1) / (next.speed ?? 1);
      if (next === current) return;
      next.action.reset().play();
      if (current) next.action.crossFadeFrom(current.action, BLEND, false);
      current = next;
    },
    update: (dt) => mixer.update(dt),
    /** Holds the fingers of one hand in a grip, over whatever movement is playing. */
    grip(name, side) { for (const [bone, q] of Object.entries(data.grips[name][side].rotations)) byName[bone].quaternion.set(...q); },
    bone: (name) => byName[name],
    /** In first person his own head must not be in the way. */
    showHead(shown) { for (const m of meshes) if (m.head) m.mesh.visible = shown; },
    /** Lit by the lamps of the room he is in. */
    setLamps(next) { for (const m of meshes) m.mesh.material = kit.material(m.part, next); },
  };
}
