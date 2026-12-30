import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  afterDraw,
  createHeroHeartAssembly,
  createRosePetalGeometry,
  createSoftGlowTexture,
  detectSoftwareGl,
} from '../../utils/threeHelpers';

interface HeartCanvas3DProps {
  burstSignal: number;
  revealed: boolean;
  className?: string;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

export const HeartCanvas3D: React.FC<HeartCanvas3DProps> = ({
  burstSignal,
  revealed,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const burstRef = useRef<number>(0);
  const revealedRef = useRef<boolean>(revealed);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    revealedRef.current = revealed;
  }, [revealed]);

  useEffect(() => {
    if (burstSignal > 0) {
      burstRef.current = 1.0;
    }
  }, [burstSignal]);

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
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = false;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x14040a, 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, width < 640 ? 8.2 : 6.4);

    // Balanced warm/cool romantic 3-point studio lighting
    const hemi = new THREE.HemisphereLight(0xffccd9, 0x260612, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe0c4, 2.3);
    keyLight.position.set(4.5, 5.2, 6.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff6b97, 2.6);
    rimLight.position.set(-5.0, 2.5, -4.5);
    scene.add(rimLight);

    const roseFill = new THREE.PointLight(0xe04877, 3.2, 18, 1.8);
    roseFill.position.set(0, -1.5, 3.2);
    scene.add(roseFill);

    const goldAccent = new THREE.PointLight(0xf0cd8f, 2.2, 14, 1.6);
    goldAccent.position.set(2.8, 1.8, 2.4);
    scene.add(goldAccent);

    // Sculpted composite hero 3D heart
    const heart = createHeroHeartAssembly(isSoftwareGl);
    scene.add(heart.group);

    // Ambient glowing pink & champagne dust particles
    const dustCount = width < 640 ? 150 : 280;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);
    const dustBasePhases = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      const r = 2.4 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = (r * Math.cos(phi)) * 0.72;
      dustPositions[i * 3 + 2] = (r * Math.sin(phi) * Math.sin(theta)) - 1.2;
      dustBasePhases[i] = Math.random() * Math.PI * 2;

      const mix = Math.random();
      if (mix < 0.55) {
        _color.set('#ff8fb3');
      } else if (mix < 0.85) {
        _color.set('#f4d6a0');
      } else {
        _color.set('#fff0f4');
      }
      dustColors[i * 3] = _color.r;
      dustColors[i * 3 + 1] = _color.g;
      dustColors[i * 3 + 2] = _color.b;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));
    const glowTex = createSoftGlowTexture('rgba(255,244,248,1)', 'rgba(235,120,160,0.45)');
    const dustMat = new THREE.PointsMaterial({
      size: 0.14,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Burst particle ring triggered on "Open Your Surprise"
    const burstCount = 140;
    const burstPos = new Float32Array(burstCount * 3);
    const burstVel = new Float32Array(burstCount * 3);
    const burstColors = new Float32Array(burstCount * 3);
    for (let i = 0; i < burstCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const e = (Math.random() - 0.5) * Math.PI;
      const spd = 2.6 + Math.random() * 4.8;
      burstVel[i * 3] = Math.cos(a) * Math.cos(e) * spd;
      burstVel[i * 3 + 1] = Math.sin(e) * spd * 0.9;
      burstVel[i * 3 + 2] = Math.sin(a) * Math.cos(e) * spd;
      _color.set(i % 3 === 0 ? '#ffd9a0' : i % 3 === 1 ? '#ff79a2' : '#fff3f6');
      burstColors[i * 3] = _color.r;
      burstColors[i * 3 + 1] = _color.g;
      burstColors[i * 3 + 2] = _color.b;
    }
    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPos, 3));
    burstGeo.setAttribute('color', new THREE.BufferAttribute(burstColors, 3));
    const burstMat = new THREE.PointsMaterial({
      size: 0.22,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    // Instanced organic 3D rose petals
    const petalCount = width < 640 ? 28 : 48;
    const petalGeo = createRosePetalGeometry();
    const petalMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.62,
      metalness: 0.04,
      emissive: 0x3b0718,
      emissiveIntensity: 0.35,
      side: THREE.DoubleSide,
    });
    const petals = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    petals.frustumCulled = false;

    const petalData = Array.from({ length: petalCount }, (_, i) => {
      const palette = ['#8e163b', '#b92652', '#db5a80', '#6d0f2d', '#e890ab'];
      _color.set(palette[i % palette.length]);
      petals.setColorAt(i, _color);
      return {
        x: (Math.random() - 0.5) * 12,
        y: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 7 - 0.8,
        speed: 0.35 + Math.random() * 0.45,
        swayAmp: 0.4 + Math.random() * 0.6,
        swayFreq: 0.5 + Math.random() * 0.7,
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: Math.random() * Math.PI * 2,
        scale: 0.65 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2,
      };
    });
    if (petals.instanceColor) petals.instanceColor.needsUpdate = true;
    scene.add(petals);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Mouse / touch parallax state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 8.2 : 6.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    const handleContextRestored = () => {
      setFallbackActive(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const clock = new THREE.Clock();
    const frameIdRef = { current: 0 };
    let burstAge = 0;
    let disposed = false;

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 3.2, delta);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 3.2, delta);

      const motionScale = prefersReduced ? 0.15 : 1;

      // Heartbeat double-pulse rhythm
      const beatCycle = (elapsed * 0.85) % 1;
      const lub = Math.exp(-Math.pow((beatCycle - 0.12) * 14, 2)) * 0.075;
      const dub = Math.exp(-Math.pow((beatCycle - 0.28) * 16, 2)) * 0.048;
      const pulse = 1 + (lub + dub) * motionScale;

      const burstLift = burstRef.current > 0 ? Math.sin(burstRef.current * Math.PI) * 0.24 : 0;
      heart.group.scale.setScalar(pulse + burstLift);
      heart.group.rotation.y = Math.sin(elapsed * 0.42 * motionScale) * 0.36 + pointer.x * 0.32;
      heart.group.rotation.x = Math.cos(elapsed * 0.31 * motionScale) * 0.08 - pointer.y * 0.18;
      heart.group.position.y = Math.sin(elapsed * 0.7 * motionScale) * 0.18 + (revealedRef.current ? 0.25 : 0);

      heart.ringPrimary.rotation.z += delta * 0.28 * motionScale;
      heart.ringSecondary.rotation.z -= delta * 0.2 * motionScale;
      heart.glowSprite.material.opacity = 0.65 + (lub + dub) * 2.2;

      // Camera subtle parallax drift
      const baseZ = (container.clientWidth || window.innerWidth) < 640 ? 8.2 : 6.4;
      const targetZ = revealedRef.current ? baseZ - 0.6 : baseZ;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.65, 2.4, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.42 + 0.15, 2.4, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 1.8, delta);
      camera.lookAt(0, revealedRef.current ? 0.15 : 0, 0);

      // Rotate ambient dust slowly
      dustPoints.rotation.y = elapsed * 0.032 * motionScale;
      dustPoints.rotation.x = Math.sin(elapsed * 0.06 * motionScale) * 0.06;

      // Animate burst explosion
      if (burstRef.current > 0) {
        if (burstAge === 0) {
          for (let i = 0; i < burstCount * 3; i++) burstPos[i] = 0;
        }
        burstAge += delta;
        burstRef.current = Math.max(0, 1 - burstAge / 1.9);
        const posAttr = burstGeo.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < burstCount; i++) {
          const i3 = i * 3;
          arr[i3] += burstVel[i3] * delta * (0.4 + burstRef.current * 0.9);
          arr[i3 + 1] += (burstVel[i3 + 1] * delta * (0.4 + burstRef.current * 0.9)) - delta * 0.25;
          arr[i3 + 2] += burstVel[i3 + 2] * delta * (0.4 + burstRef.current * 0.9);
        }
        posAttr.needsUpdate = true;
        burstMat.opacity = Math.pow(burstRef.current, 1.4) * 0.95;
        if (burstRef.current === 0) {
          burstAge = 0;
        }
      }

      // Animate instanced rose petals
      for (let i = 0; i < petalCount; i++) {
        const p = petalData[i];
        p.y -= p.speed * delta * motionScale;
        if (p.y < -5.5) {
          p.y = 5.5;
          p.x = (Math.random() - 0.5) * 12;
        }
        const px = p.x + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp;
        _dummy.position.set(px, p.y, p.z);
        _dummy.rotation.set(
          p.rotX + elapsed * 0.45 * motionScale,
          p.rotY + elapsed * 0.65 * motionScale,
          p.rotZ + Math.sin(elapsed * 0.8 + p.phase) * 0.5
        );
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
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      heart.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      glowTex.dispose();
      burstGeo.dispose();
      burstMat.dispose();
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
            'radial-gradient(circle at 50% 45%, rgba(168, 22, 66, 0.36) 0%, rgba(28, 6, 14, 0.88) 52%, rgba(8, 3, 5, 1) 100%)',
        }}
      >
        <div className="heartbeat-subtle h-44 w-44 rounded-full bg-gradient-to-br from-[#d9577e]/45 via-[#8e163b]/35 to-transparent blur-2xl" />
      </div>
    );
  }

  return <div ref={mountRef} className={`pointer-events-none h-full w-full ${className}`} />;
};
