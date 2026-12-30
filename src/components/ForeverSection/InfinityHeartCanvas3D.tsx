import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  afterDraw,
  createInfinityHeartAssembly,
  createRosePetalGeometry,
  createSoftGlowTexture,
  detectSoftwareGl,
} from '../../utils/threeHelpers';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

export const InfinityHeartCanvas3D: React.FC<{ className?: string }> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    const isSoftwareGl = detectSoftwareGl();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0306, 0.036);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.1, width < 640 ? 9.6 : 7.4);

    // Warm/cool romantic lighting rig
    scene.add(new THREE.HemisphereLight(0xffdae6, 0x1a040c, 0.65));

    const key = new THREE.DirectionalLight(0xffe1bc, 2.5);
    key.position.set(4, 4, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xe65382, 2.8);
    rim.position.set(-5, 2, -4);
    scene.add(rim);

    const heartPoint = new THREE.PointLight(0xff80a8, 2.8, 16, 1.8);
    heartPoint.position.set(0, 0, 2.6);
    scene.add(heartPoint);

    const infinity = createInfinityHeartAssembly();
    scene.add(infinity.group);

    // Starry deep-burgundy cosmos
    const starCount = width < 640 ? 180 : 320;
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 4.5 + Math.random() * 14;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
      starPos[i * 3 + 1] = r * Math.cos(p) * 0.72;
      starPos[i * 3 + 2] = r * Math.sin(p) * Math.sin(t) - 2.5;
      _color.set(i % 3 === 0 ? '#f6d8a6' : i % 3 === 1 ? '#ffc5d6' : '#ffffff');
      starColors[i * 3] = _color.r;
      starColors[i * 3 + 1] = _color.g;
      starColors[i * 3 + 2] = _color.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starTex = createSoftGlowTexture('rgba(255,250,252,1)', 'rgba(244,180,200,0.35)');
    const starMat = new THREE.PointsMaterial({
      size: 0.13,
      map: starTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Floating rose petals
    const petalCount = width < 640 ? 18 : 30;
    const petalGeo = createRosePetalGeometry();
    const petalMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.65,
      metalness: 0.04,
      emissive: 0x3b0718,
      emissiveIntensity: 0.3,
      side: THREE.DoubleSide,
    });
    const petals = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    petals.frustumCulled = false;
    const pData = Array.from({ length: petalCount }, (_, i) => {
      _color.set(i % 2 === 0 ? '#b92652' : '#e07a98');
      petals.setColorAt(i, _color);
      return {
        x: (Math.random() - 0.5) * 11,
        y: (Math.random() - 0.5) * 8,
        z: (Math.random() - 0.5) * 6 - 1,
        speed: 0.28 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
        scale: 0.6 + Math.random() * 0.65,
      };
    });
    if (petals.instanceColor) petals.instanceColor.needsUpdate = true;
    scene.add(petals);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 9.6 : 7.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const onLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    const onRestored = () => setFallbackActive(false);
    renderer.domElement.addEventListener('webglcontextlost', onLost);
    renderer.domElement.addEventListener('webglcontextrestored', onRestored);

    const clock = new THREE.Clock();
    const frameIdRef = { current: 0 };
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const motion = prefersReduced ? 0.15 : 1;

      const beat = 1 + Math.sin(elapsed * 2.1 * motion) * 0.045;
      infinity.centerHeart.scale.setScalar(beat);
      infinity.group.rotation.y = Math.sin(elapsed * 0.28 * motion) * 0.34;
      infinity.group.rotation.x = Math.cos(elapsed * 0.22 * motion) * 0.1;
      infinity.outerHalo.rotation.z += delta * 0.18 * motion;

      stars.rotation.y = elapsed * 0.02 * motion;
      camera.position.x = Math.sin(elapsed * 0.18 * motion) * 0.55;
      camera.position.y = Math.cos(elapsed * 0.14 * motion) * 0.28;
      camera.lookAt(0, 0, 0);

      for (let i = 0; i < petalCount; i++) {
        const p = pData[i];
        p.y -= p.speed * delta * motion;
        if (p.y < -4.5) p.y = 4.5;
        _dummy.position.set(p.x + Math.sin(elapsed * 0.6 + p.phase) * 0.45, p.y, p.z);
        _dummy.rotation.set(elapsed * 0.4 + p.phase, elapsed * 0.55, p.phase);
        _dummy.scale.setScalar(p.scale);
        _dummy.updateMatrix();
        petals.setMatrixAt(i, _dummy.matrix);
      }
      petals.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(renderer, tick, frameIdRef);
      } else {
        frameIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameIdRef.current);
      window.clearTimeout(frameIdRef.current);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
      infinity.dispose();
      starGeo.dispose();
      starMat.dispose();
      starTex.dispose();
      petalGeo.dispose();
      petalMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallbackActive) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center ${className}`}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(180, 32, 74, 0.34), rgba(8, 3, 5, 0.95) 68%)',
        }}
      />
    );
  }

  return <div ref={mountRef} className={`pointer-events-none h-full w-full ${className}`} />;
};
