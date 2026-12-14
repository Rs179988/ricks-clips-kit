/** Modern Three.js 0.187 HDR environment loader (replaces deprecated RGBELoader). */
import * as THREE from 'three';
import {HDRLoader} from 'three/examples/jsm/loaders/HDRLoader.js';

const loader = new HDRLoader();

/** Load an equirectangular .hdr asset with modern HDRLoader + PMREM filtering. */
export async function loadHdrEnvironment(url: string, renderer: THREE.WebGLRenderer): Promise<THREE.Texture> {
  const raw = await loader.loadAsync(url);
  raw.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envMap = pmrem.fromEquirectangular(raw).texture;
  raw.dispose();
  pmrem.dispose();
  return envMap;
}
