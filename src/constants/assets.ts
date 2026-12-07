/**
 * 3D assets loaded from public CDNs at runtime.
 * If a URL fails, the scene falls back to procedural geometry automatically.
 */
export const SCENE_ASSETS = {
  // Three.js official example model (glTF, CC-BY 4.0 — credited in the footer)
  helmetModel: "https://threejs.org/examples/models/gltf/DamagedHelmet/glTF/DamagedHelmet.gltf",
} as const;
