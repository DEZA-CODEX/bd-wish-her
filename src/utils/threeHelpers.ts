import * as THREE from 'three';

export function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return true;
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param) || '');
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

export function createSoftGlowTexture(innerHex: string, midHex: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.28, midHex);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createHeartShape(scale = 1): THREE.Shape {
  const s = new THREE.Shape();
  const x = 0;
  const y = 0;
  s.moveTo(x, y + 0.35 * scale);
  s.bezierCurveTo(
    x, y + 0.55 * scale,
    x - 0.1 * scale, y + 0.9 * scale,
    x - 0.5 * scale, y + 0.9 * scale
  );
  s.bezierCurveTo(
    x - 1.12 * scale, y + 0.9 * scale,
    x - 1.12 * scale, y + 0.15 * scale,
    x - 1.12 * scale, y + 0.15 * scale
  );
  s.bezierCurveTo(
    x - 1.12 * scale, y - 0.45 * scale,
    x - 0.55 * scale, y - 0.92 * scale,
    x, y - 1.28 * scale
  );
  s.bezierCurveTo(
    x + 0.55 * scale, y - 0.92 * scale,
    x + 1.12 * scale, y - 0.45 * scale,
    x + 1.12 * scale, y + 0.15 * scale
  );
  s.bezierCurveTo(
    x + 1.12 * scale, y + 0.15 * scale,
    x + 1.12 * scale, y + 0.9 * scale,
    x + 0.5 * scale, y + 0.9 * scale
  );
  s.bezierCurveTo(
    x + 0.1 * scale, y + 0.9 * scale,
    x, y + 0.55 * scale,
    x, y + 0.35 * scale
  );
  return s;
}

export function createSculptedHeartGeometry(scale = 1, depth = 0.34): THREE.ExtrudeGeometry {
  const shape = createHeartShape(scale);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: depth * scale,
    bevelEnabled: true,
    bevelSegments: 14,
    steps: 4,
    bevelSize: 0.24 * scale,
    bevelThickness: 0.28 * scale,
    curveSegments: 36,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

export function createRosePetalGeometry(): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(0.24, 0.32, 6, 8);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Taper base and round tip like a real rose petal
    const normY = (y + 0.16) / 0.32;
    const widthFactor = Math.sin(Math.pow(normY, 0.68) * Math.PI);
    const shapedX = x * (0.35 + widthFactor * 0.95);
    // Subtle velvet cup & edge curl
    const cup = (shapedX * shapedX) * 2.8 - Math.pow(normY - 0.55, 2) * 0.24;
    const curl = normY > 0.72 ? (normY - 0.72) * 0.28 : 0;
    pos.setXYZ(i, shapedX, y, cup + curl);
  }
  geo.computeVertexNormals();
  return geo;
}

// Composite multi-part 3D luxury heart assembly (outer ruby heart + glowing inner core
// + dual bevelled champagne-gold orbital rings + orbiting crystal gems + halo glow).
export function createHeroHeartAssembly(isSoftwareGl: boolean): {
  group: THREE.Group;
  outerHeart: THREE.Mesh;
  innerHeart: THREE.Mesh;
  ringPrimary: THREE.Mesh;
  ringSecondary: THREE.Mesh;
  gemNodes: THREE.Mesh[];
  glowSprite: THREE.Sprite;
  dispose: () => void;
} {
  const group = new THREE.Group();

  const outerGeo = createSculptedHeartGeometry(1.05, 0.36);
  const outerMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#9e1439'),
    emissive: new THREE.Color('#470518'),
    emissiveIntensity: 0.65,
    metalness: 0.18,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    sheen: 0.45,
    sheenColor: new THREE.Color('#ff8fab'),
    reflectivity: 0.95,
    transmission: isSoftwareGl ? 0 : 0.22,
    thickness: 1.2,
    ior: 1.55,
  });
  const outerHeart = new THREE.Mesh(outerGeo, outerMat);
  group.add(outerHeart);

  const innerGeo = createSculptedHeartGeometry(0.62, 0.25);
  const innerMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ff85a8'),
    emissive: new THREE.Color('#e04372'),
    emissiveIntensity: 1.15,
    metalness: 0.1,
    roughness: 0.38,
  });
  const innerHeart = new THREE.Mesh(innerGeo, innerMat);
  group.add(innerHeart);

  const goldMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e7c890'),
    metalness: 0.94,
    roughness: 0.18,
    emissive: new THREE.Color('#4d3512'),
    emissiveIntensity: 0.22,
    clearcoat: 0.5,
  });

  const roseGoldMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e9a6ad'),
    metalness: 0.9,
    roughness: 0.24,
    emissive: new THREE.Color('#441524'),
    emissiveIntensity: 0.18,
  });

  const ringPrimaryGeo = new THREE.TorusGeometry(2.15, 0.022, 18, 96);
  const ringPrimary = new THREE.Mesh(ringPrimaryGeo, goldMat);
  ringPrimary.rotation.set(Math.PI * 0.42, 0.22, -0.18);
  group.add(ringPrimary);

  const ringSecondaryGeo = new THREE.TorusGeometry(2.58, 0.015, 14, 96);
  const ringSecondary = new THREE.Mesh(ringSecondaryGeo, roseGoldMat);
  ringSecondary.rotation.set(Math.PI * 0.56, -0.35, 0.24);
  group.add(ringSecondary);

  const gemGeo = new THREE.OctahedronGeometry(0.068, 1);
  const gemMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#fff1f5'),
    emissive: new THREE.Color('#f5a6bd'),
    emissiveIntensity: 1.2,
    metalness: 0.4,
    roughness: 0.1,
  });
  const gemNodes: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const gem = new THREE.Mesh(gemGeo, gemMat);
    const angle = (i / 6) * Math.PI * 2;
    gem.position.set(Math.cos(angle) * 2.15, Math.sin(angle) * 2.15, 0);
    ringPrimary.add(gem);
    gemNodes.push(gem);
  }

  const glowTex = createSoftGlowTexture('rgba(255, 140, 178, 0.55)', 'rgba(176, 26, 72, 0.2)');
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.72,
  });
  const glowSprite = new THREE.Sprite(glowMat);
  glowSprite.scale.set(6.4, 6.4, 1);
  glowSprite.position.set(0, 0, -0.9);
  group.add(glowSprite);

  const dispose = () => {
    outerGeo.dispose();
    outerMat.dispose();
    innerGeo.dispose();
    innerMat.dispose();
    ringPrimaryGeo.dispose();
    goldMat.dispose();
    ringSecondaryGeo.dispose();
    roseGoldMat.dispose();
    gemGeo.dispose();
    gemMat.dispose();
    glowTex.dispose();
    glowMat.dispose();
  };

  return { group, outerHeart, innerHeart, ringPrimary, ringSecondary, gemNodes, glowSprite, dispose };
}

// Composite 3D Infinity Heart for Section 08 (Forever and Always)
export function createInfinityHeartAssembly(): {
  group: THREE.Group;
  infinityMesh: THREE.Mesh;
  centerHeart: THREE.Mesh;
  outerHalo: THREE.Mesh;
  pearlNodes: THREE.Mesh[];
  dispose: () => void;
} {
  const group = new THREE.Group();

  class InfinityCurve extends THREE.Curve<THREE.Vector3> {
    getPoint(t: number, optionalTarget = new THREE.Vector3()): THREE.Vector3 {
      const angle = t * Math.PI * 2;
      const denom = 1 + Math.sin(angle) * Math.sin(angle);
      const scale = 2.65;
      const x = (scale * Math.cos(angle)) / denom;
      const y = (scale * Math.sin(angle) * Math.cos(angle)) / denom * 1.15;
      const z = Math.sin(angle * 2) * 0.42;
      return optionalTarget.set(x, y, z);
    }
  }

  const infCurve = new InfinityCurve();
  const infGeo = new THREE.TubeGeometry(infCurve, 140, 0.105, 18, true);
  const infMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#eac991'),
    metalness: 0.92,
    roughness: 0.16,
    emissive: new THREE.Color('#5a261e'),
    emissiveIntensity: 0.25,
    clearcoat: 0.85,
  });
  const infinityMesh = new THREE.Mesh(infGeo, infMat);
  group.add(infinityMesh);

  // Twin luminous rose ribbon weaving slightly behind
  const ribbonGeo = new THREE.TubeGeometry(infCurve, 120, 0.042, 12, true);
  const ribbonMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ff89ad'),
    emissive: new THREE.Color('#e04877'),
    emissiveIntensity: 1.05,
    roughness: 0.28,
    metalness: 0.2,
  });
  const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbonMesh.scale.set(1.06, 1.14, 1.06);
  ribbonMesh.rotation.x = 0.2;
  group.add(ribbonMesh);

  // Sculpted glowing ruby heart cradled at the center intersection
  const centerGeo = createSculptedHeartGeometry(0.56, 0.24);
  const centerMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#b81d48'),
    emissive: new THREE.Color('#801134'),
    emissiveIntensity: 0.85,
    metalness: 0.22,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const centerHeart = new THREE.Mesh(centerGeo, centerMat);
  group.add(centerHeart);

  // Outer celestial gold ring
  const haloGeo = new THREE.TorusGeometry(3.25, 0.014, 12, 110);
  const haloMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#f0d8ab'),
    emissive: new THREE.Color('#966d34'),
    emissiveIntensity: 0.45,
    metalness: 0.85,
    roughness: 0.25,
  });
  const outerHalo = new THREE.Mesh(haloGeo, haloMat);
  outerHalo.rotation.x = 0.52;
  group.add(outerHalo);

  // Floating glowing crystal pearls around the infinity ribbon
  const pearlGeo = new THREE.SphereGeometry(0.06, 14, 14);
  const pearlMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#fff2f6'),
    emissive: new THREE.Color('#f7b5c8'),
    emissiveIntensity: 1.25,
    roughness: 0.12,
    metalness: 0.3,
  });
  const pearlNodes: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const p = new THREE.Mesh(pearlGeo, pearlMat);
    const pt = infCurve.getPoint(i / 8);
    p.position.copy(pt);
    group.add(p);
    pearlNodes.push(p);
  }

  const glowTex = createSoftGlowTexture('rgba(247, 134, 170, 0.48)', 'rgba(130, 18, 56, 0.16)');
  const glowMat = new THREE.SpriteMaterial({
    map: glowTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.78,
  });
  const glow = new THREE.Sprite(glowMat);
  glow.scale.set(7.8, 5.2, 1);
  glow.position.z = -1.2;
  group.add(glow);

  const dispose = () => {
    infGeo.dispose();
    infMat.dispose();
    ribbonGeo.dispose();
    ribbonMat.dispose();
    centerGeo.dispose();
    centerMat.dispose();
    haloGeo.dispose();
    haloMat.dispose();
    pearlGeo.dispose();
    pearlMat.dispose();
    glowTex.dispose();
    glowMat.dispose();
  };

  return { group, infinityMesh, centerHeart, outerHalo, pearlNodes, dispose };
}

export function afterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  scheduleIdRef: { current: number }
): void {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  if (!gl || !gl.fenceSync) {
    scheduleIdRef.current = window.setTimeout(cb, 80);
    return;
  }
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const poll = () => {
    const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
    if (state === gl.UNSIGNALED) {
      scheduleIdRef.current = window.setTimeout(poll, 5);
    } else {
      if (sync) gl.deleteSync(sync);
      scheduleIdRef.current = window.setTimeout(cb, 80);
    }
  };
  scheduleIdRef.current = window.setTimeout(poll, 5);
}
