import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { gsap } from 'gsap';
import { crowVertexShader, crowFragmentShader } from './crowShaders';
import { isLowEndDevice, useReducedMotion } from '../../lib/motion';

interface CrowParticlesProps {
  scrollProgress?: number;
  onLoaded?: () => void;
}

export const CrowParticles: React.FC<CrowParticlesProps> = ({
  scrollProgress = 0,
  onLoaded,
}) => {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const prefersReduced = useReducedMotion();
  const { viewport } = useThree();

  // 10,000 points on desktop, 2,500 on mobile/low-spec devices for 60FPS lock
  const particleCount = useMemo(() => {
    if (typeof window === 'undefined') return 2500;
    const isMobile = window.innerWidth < 768;
    const isLowSpec = isLowEndDevice();
    if (isMobile || isLowSpec) return 2500;
    return 10000;
  }, []);

  const { positions, targets, randoms, sparks, sizes } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const tgt = new Float32Array(particleCount * 3);
    const rnd = new Float32Array(particleCount * 3);
    const spk = new Float32Array(particleCount);
    const szs = new Float32Array(particleCount);

    const cw = 800;
    const ch = 600;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');

    const interiorPixels: Array<{ x: number; y: number }> = [];
    const contourPixels: Array<{ x: number; y: number }> = [];

    if (ctx) {
      ctx.fillStyle = '#FFFFFF';

      // Draw anatomical flying crow silhouette with feathered wings & sharp beak
      const pathData = `
        M 400,210 
        C 430,205 465,195 490,175 
        C 515,155 545,130 580,105 
        C 625,75 670,45 725,25 
        C 745,18 755,28 740,42 
        C 715,68 675,102 630,135 
        C 655,125 690,110 720,95 
        C 735,88 742,98 730,110 
        C 700,138 655,170 605,200 
        C 625,195 655,185 680,175 
        C 695,168 700,178 688,190 
        C 655,220 610,248 555,275 
        C 530,288 495,302 460,312 
        C 445,340 435,375 430,415 
        C 445,435 465,475 480,520 
        C 488,542 472,552 455,535 
        C 435,515 418,485 400,450 
        C 382,485 365,515 345,535 
        C 328,552 312,542 320,520 
        C 335,475 355,435 370,415 
        C 365,375 355,340 340,312 
        C 305,302 270,288 245,275 
        C 190,248 145,220 112,190 
        C 100,178 105,168 120,175 
        C 145,185 175,195 195,200 
        C 145,170 100,138 70,110 
        C 58,98 65,88 80,95 
        C 110,110 145,125 170,135 
        C 125,102 85,68 60,42 
        C 45,28 55,18 75,25 
        C 130,45 175,75 220,105 
        C 255,130 285,155 310,175 
        C 335,195 370,205 400,210 Z
      `;

      const crowPath = new Path2D(pathData);
      ctx.fill(crowPath);

      // Sharp head & pointed beak
      ctx.beginPath();
      ctx.moveTo(385, 215);
      ctx.bezierCurveTo(385, 190, 392, 165, 400, 150);
      ctx.bezierCurveTo(405, 140, 412, 130, 422, 122);
      ctx.lineTo(465, 115);
      ctx.lineTo(420, 138);
      ctx.bezierCurveTo(415, 155, 412, 180, 415, 215);
      ctx.closePath();
      ctx.fill();

      // Sample pixels
      const imgData = ctx.getImageData(0, 0, cw, ch).data;
      for (let y = 1; y < ch - 1; y += 3) {
        for (let x = 1; x < cw - 1; x += 3) {
          const idx = (y * cw + x) * 4;
          const alpha = imgData[idx + 3];
          if (alpha > 70) {
            // Check if boundary pixel
            const top = imgData[((y - 1) * cw + x) * 4 + 3];
            const bottom = imgData[((y + 1) * cw + x) * 4 + 3];
            const left = imgData[(y * cw + (x - 1)) * 4 + 3];
            const right = imgData[(y * cw + (x + 1)) * 4 + 3];

            if (top < 30 || bottom < 30 || left < 30 || right < 30) {
              contourPixels.push({ x, y });
            } else {
              interiorPixels.push({ x, y });
            }
          }
        }
      }
    }

    const hasContours = contourPixels.length > 0;
    const hasInterior = interiorPixels.length > 0;
    const aspectScale = 5.2;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // Initial chaotic noise distribution
      pos[i3] = (Math.random() - 0.5) * 14.0;
      pos[i3 + 1] = (Math.random() - 0.5) * 10.0;
      pos[i3 + 2] = (Math.random() - 0.5) * 7.0;

      // 40% chance of sampling contour to make the crow silhouette razor-sharp
      const useContour = hasContours && (Math.random() < 0.45 || !hasInterior);
      const pixelPool = useContour ? contourPixels : interiorPixels;

      if (pixelPool.length > 0) {
        const p = pixelPool[Math.floor(Math.random() * pixelPool.length)];
        const nx = (p.x / cw - 0.5) * aspectScale;
        const ny = -(p.y / ch - 0.5) * (aspectScale * (ch / cw));
        // Centered elevation
        tgt[i3] = nx + (Math.random() - 0.5) * 0.025;
        tgt[i3 + 1] = ny + 0.35 + (Math.random() - 0.5) * 0.025;
        tgt[i3 + 2] = (Math.random() - 0.5) * 0.18;
      } else {
        // Geometric fallback
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * 2.2;
        tgt[i3] = Math.cos(angle) * r;
        tgt[i3 + 1] = Math.sin(angle) * (r * 0.6) + 0.3;
        tgt[i3 + 2] = (Math.random() - 0.5) * 0.15;
      }

      rnd[i3] = Math.random();
      rnd[i3 + 1] = Math.random();
      rnd[i3 + 2] = Math.random();

      // 10% acid-lime sparks
      spk[i] = Math.random() < 0.1 ? 1.0 : 0.0;

      // Small, crisp particle sizes (between 2.8 and 4.8) to prevent blurry blobs
      szs[i] = Math.random() * 2.0 + 2.8;
    }

    return {
      positions: pos,
      targets: tgt,
      randoms: rnd,
      sparks: spk,
      sizes: szs,
    };
  }, [particleCount]);

  const uniforms = useMemo(() => {
    return {
      uTime: { value: 0 },
      uProgress: { value: prefersReduced ? 1.0 : 0.0 },
      uMouse: { value: new THREE.Vector2(-999, -999) },
      uMouseRadius: { value: 1.5 },
      uScrollProgress: { value: 0.0 },
      uPixelRatio: { value: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2) },
      uColorCore: { value: new THREE.Color('#9DB4FF') },  // silver-blue core
      uColorSpark: { value: new THREE.Color('#C6FF3D') }, // acid-lime sparks
    };
  }, [prefersReduced]);

  // Entry: noise converges into the crow over 2.2s with ease-out-expo
  useEffect(() => {
    if (prefersReduced) {
      if (materialRef.current) materialRef.current.uniforms.uProgress.value = 1.0;
      onLoaded?.();
      return;
    }

    const anim = gsap.to(uniforms.uProgress, {
      value: 1.0,
      duration: 2.2,
      ease: 'expo.out',
      delay: 0.15,
      onComplete: () => {
        onLoaded?.();
      },
    });

    return () => {
      anim.kill();
    };
  }, [prefersReduced, uniforms, onLoaded]);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uScrollProgress.value = scrollProgress;
    }
  }, [scrollProgress]);

  const mouseState = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;

      mouseState.current.targetX = x;
      mouseState.current.targetY = y;

      if (materialRef.current) {
        const worldX = (x * viewport.width) / 2;
        const worldY = (y * viewport.height) / 2;
        materialRef.current.uniforms.uMouse.value.set(worldX, worldY);
      }
    };

    window.addEventListener('mousemove', handlePointerMove);
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, [viewport]);

  useFrame((state, delta) => {
    // 60FPS lock: Pause rendering when tab is hidden
    if (typeof document !== 'undefined' && document.hidden) return;

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
    }

    mouseState.current.x = THREE.MathUtils.lerp(
      mouseState.current.x,
      mouseState.current.targetX,
      0.05
    );
    mouseState.current.y = THREE.MathUtils.lerp(
      mouseState.current.y,
      mouseState.current.targetY,
      0.05
    );

    // Subtle 4-degree camera parallax
    if (!prefersReduced) {
      state.camera.rotation.y = mouseState.current.x * 0.055;
      state.camera.rotation.x = -mouseState.current.y * 0.055;
      state.camera.position.x = mouseState.current.x * 0.22;
      state.camera.position.y = mouseState.current.y * 0.18;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aTarget" args={[targets, 3]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 3]} />
        <bufferAttribute attach="attributes-aSpark" args={[sparks, 1]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={crowVertexShader}
        fragmentShader={crowFragmentShader}
        uniforms={uniforms}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};
