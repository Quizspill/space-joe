// The finishing pass, on top of the finished 3D picture: contact shadows in every gap and under every object, glow round lamps and windows,
// then the look of a camera: film tone, a little contrast and colour, darker corners, fine grain, smooth edges.
// One extra texture for the surface directions, no second drawing of the room. "?fx=0" in the address switches it all off, to compare speed.
import * as THREE from 'three';
import { float, interleavedGradientNoise, luminance, mix, mrt, normalView, output, pass, perspectiveDepthToViewZ, renderOutput, screenCoordinate, screenSize, screenUV, smoothstep, vec2, vec3, vec4 } from 'three/tsl';
import { ao } from '../../vendor/three/addons/tsl/display/GTAONode.js';
import { bloom } from '../../vendor/three/addons/tsl/display/BloomNode.js';
import { fxaa } from '../../vendor/three/addons/tsl/display/FXAANode.js';

/** The raw shadows are speckled. Averages nine neighbours, leaving out those at another distance so shadows do not bleed over edges. */
function smooth(raw, depth, camera) {
  const away = (uv) => perspectiveDepthToViewZ(depth.sample(uv).r, float(camera.near), float(camera.far)).negate();
  const here = away(screenUV), texel = vec2(2.5).div(screenSize); // a bit over one half-size pixel
  let sum = float(0), weights = float(0);
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) {
    const uv = screenUV.add(vec2(x, y).mul(texel));
    const weight = away(uv).sub(here).abs().div(here.mul(0.03)).oneMinus().clamp(0.001, 1);
    sum = sum.add(raw.sample(uv).r.mul(weight));
    weights = weights.add(weight);
  }
  return sum.div(weights);
}

export function createPost(renderer, scene, camera) {
  const world = pass(scene, camera, { samples: 0 }); // edges are smoothed at the end instead, which is cheaper on a laptop
  world.setMRT(mrt({ output, normal: normalView }));
  const lit = world.getTextureNode('output'), depth = world.getTextureNode('depth'), normal = world.getTextureNode('normal');

  const shade = ao(depth, normal, camera);
  shade.resolutionScale = 0.5; // half size: the shadows are soft anyway
  shade.radius.value = 0.3; // metres. START VALUES from here on
  shade.thickness.value = 1;
  shade.samples.value = 12;
  const contact = smooth(shade.getTextureNode(), depth, camera).pow(1.2);

  const glow = bloom(lit, 0.22, 0.5, 1.4); // strength, spread, how bright before it glows
  const film = renderOutput(vec4(lit.rgb.mul(contact).add(glow.rgb), 1)).rgb; // tone mapping and exposure happen here

  const graded = mix(vec3(luminance(film)), film, 1.08); // a touch more colour
  const punched = mix(graded, graded.mul(graded).mul(float(3).sub(graded.mul(2))), 0.25); // gentle S curve: deeper shadows, firmer lights
  const corner = smoothstep(0.35, 0.95, screenUV.sub(0.5).length()).mul(0.28).oneMinus();
  const grain = interleavedGradientNoise(screenCoordinate).sub(0.5).mul(0.018); // breaks up flat colour and banding

  const pipeline = new THREE.RenderPipeline(renderer, fxaa(vec4(punched.mul(corner).add(grain), 1)));
  pipeline.outputColorTransform = false; // already done above
  return { render: () => pipeline.render(), compile: () => world.compileAsync(renderer) };
}
