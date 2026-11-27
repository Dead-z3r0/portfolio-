import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { useReducedMotion } from '../../lib/motion';

interface Particle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  startX: number;
  startY: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  phase: number;
}

interface CrowTrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface MorphingCrow {
  id: number;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  scale: number;
  baseScale: number;
  angle: number;
  flapSpeed: number;
  flapPhase: number;
  alpha: number;
  sparkColor: string;
  // Second-stage dissolution embers
  embers: CrowTrailParticle[];
}

interface SilverCrowParticleFlockProps {
  scrollProgress?: number;
  onFormed?: () => void;
}

export const SilverCrowParticleFlock: React.FC<SilverCrowParticleFlockProps> = ({
  scrollProgress = 0,
  onFormed,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [entryProgress, setEntryProgress] = useState(0);
  const prefersReduced = useReducedMotion();

  const particlesRef = useRef<Particle[]>([]);
  const crowsRef = useRef<MorphingCrow[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  const hasAnimatedRef = useRef(false);
  const onFormedRef = useRef(onFormed);
  useEffect(() => {
    onFormedRef.current = onFormed;
  }, [onFormed]);

  // 1. Load the active Silver Crow image
  useEffect(() => {
    const img = new Image();
    img.src = '/silvercrow-active.jpg';
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      sampleImage(img);
      setImageLoaded(true);
    };
  }, []);

  // 2. Sample image pixels into a dense fine-particle cloud
  const sampleImage = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;

    const sampleCanvas = document.createElement('canvas');
    const sw = 200;
    const sh = 112;
    sampleCanvas.width = sw;
    sampleCanvas.height = sh;
    const sctx = sampleCanvas.getContext('2d');
    if (!sctx) return;

    sctx.drawImage(img, 0, 0, sw, sh);
    const imgData = sctx.getImageData(0, 0, sw, sh).data;

    // Expansive, large portrait dimensions across hero background
    const imgAspect = 16 / 9;
    let targetW = Math.min(width * 0.95, 1360);
    let targetH = targetW / imgAspect;
    if (targetH > height * 0.90) {
      targetH = height * 0.90;
      targetW = targetH * imgAspect;
    }
    const offsetX = (width - targetW) / 2;
    const offsetY = (height - targetH) / 2 - 10;

    const particles: Particle[] = [];
    const isMobile = window.innerWidth < 768;
    const step = isMobile ? 2 : 1; // High particle density on desktop

    for (let y = 0; y < sh; y += step) {
      for (let x = 0; x < sw; x += step) {
        const idx = (y * sw + x) * 4;
        const r = imgData[idx];
        const g = imgData[idx + 1];
        const b = imgData[idx + 2];
        const brightness = (r + g + b) / 3;

        // Skip completely black empty borders
        if (brightness > 22) {
          const homeX = offsetX + (x / sw) * targetW;
          const homeY = offsetY + (y / sh) * targetH;

          // Scatter origin on initial explosion
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.random() * (width * 0.45) + 80;
          const startX = width / 2 + Math.cos(angle) * dist;
          const startY = height / 2 + Math.sin(angle) * dist;

          // Scatter velocity when dissolving in stage 3
          const spreadAngle = (Math.random() - 0.5) * Math.PI * 1.5;
          const spreadSpeed = Math.random() * 4 + 1.5;

          particles.push({
            x: startX,
            y: startY,
            startX,
            startY,
            homeX,
            homeY,
            vx: Math.cos(spreadAngle) * spreadSpeed,
            vy: Math.sin(spreadAngle) * spreadSpeed + 2.0, // stream downward
            color: `rgb(${r},${g},${b})`,
            size: isMobile ? 1.8 : 1.35,
            alpha: Math.min(1, brightness / 180 + 0.35),
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    particlesRef.current = particles;

    // Initialize 50-70 miniature flying crows that erupt during stage 2
    const crowCount = isMobile ? 30 : 60;
    const crows: MorphingCrow[] = [];
    const sparkColors = ['#10B981', '#C6FF3D', '#38BDF8', '#E0E7FF'];

    for (let i = 0; i < crowCount; i++) {
      // Pick random point from wings/torso as spawn origin
      const randP = particles[Math.floor(Math.random() * particles.length)] || {
        homeX: width / 2,
        homeY: height / 2,
      };

      const vx = (Math.random() - 0.5) * 8;
      const vy = Math.random() * 5 + 2.5;

      // Each crow holds 10 embers for its final Stage 3 disintegration
      const embers: CrowTrailParticle[] = [];
      for (let j = 0; j < 10; j++) {
        embers.push({
          x: 0,
          y: 0,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6 + 3,
          size: Math.random() * 2 + 1,
          alpha: Math.random() * 0.7 + 0.3,
          color: sparkColors[j % sparkColors.length],
        });
      }

      crows.push({
        id: i,
        homeX: randP.homeX,
        homeY: randP.homeY,
        x: randP.homeX,
        y: randP.homeY,
        z: Math.random() * 0.9 + 0.3,
        vx,
        vy,
        scale: 0,
        baseScale: Math.random() * 0.45 + 0.38,
        angle: Math.atan2(vy, vx),
        flapSpeed: 11 + Math.random() * 8,
        flapPhase: Math.random() * Math.PI * 2,
        alpha: 0,
        sparkColor: sparkColors[i % sparkColors.length],
        embers,
      });
    }

    crowsRef.current = crows;
  };

  // 3. Initial Assembly Animation: runs strictly once per session
  useEffect(() => {
    if (!imageLoaded) return;
    if (hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    if (prefersReduced) {
      setEntryProgress(1.0);
      onFormedRef.current?.();
      return;
    }

    const progressObj = { value: 0 };
    const tween = gsap.to(progressObj, {
      value: 1.0,
      duration: 1.9,
      ease: 'expo.out',
      delay: 0.1,
      onUpdate: () => {
        setEntryProgress(progressObj.value);
      },
      onComplete: () => {
        onFormedRef.current?.();
      },
    });

    return () => {
      tween.kill();
    };
  }, [imageLoaded, prefersReduced]);

  // 4. Mouse interaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 5. Canvas Animation Loop (Assembly -> Flocking Crows -> Particle Disintegration)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Vector drawing helper: Miniature Flying Crow with Flapping Wings
    const drawFlyingCrow = (
      x: number,
      y: number,
      scale: number,
      angle: number,
      flap: number,
      alpha: number,
      sparkColor: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

      // Sleek chrome-black feathers
      ctx.fillStyle = '#0B0D13';
      ctx.strokeStyle = '#60A5FA';
      ctx.lineWidth = 0.7;

      // 1. Torso & Wedge Tail
      ctx.beginPath();
      ctx.moveTo(13, 0);
      ctx.lineTo(19, -0.8);
      ctx.lineTo(13, 1.8);
      ctx.quadraticCurveTo(7, 4.2, 0, 3.2);
      ctx.lineTo(-7, 2.5);
      ctx.lineTo(-17, 5.2);
      ctx.lineTo(-21, 0);
      ctx.lineTo(-17, -5.2);
      ctx.lineTo(-7, -2.5);
      ctx.quadraticCurveTo(0, -3.2, 7, -4.2);
      ctx.closePath();
      ctx.fill();

      // 2. Wings with active flapping
      const leftTipY = -22 + flap * 16;
      const leftMidY = -11 + flap * 9;
      ctx.beginPath();
      ctx.moveTo(2, -2.2);
      ctx.quadraticCurveTo(0, leftMidY, -5, leftTipY);
      ctx.lineTo(-9, leftTipY + 3.5);
      ctx.lineTo(-12, leftTipY + 7);
      ctx.quadraticCurveTo(-5, leftMidY + 3.5, -3, -1);
      ctx.closePath();
      ctx.fill();

      const rightTipY = 22 - flap * 16;
      const rightMidY = 11 - flap * 9;
      ctx.beginPath();
      ctx.moveTo(2, 2.2);
      ctx.quadraticCurveTo(0, rightMidY, -5, rightTipY);
      ctx.lineTo(-9, rightTipY - 3.5);
      ctx.lineTo(-12, rightTipY - 7);
      ctx.quadraticCurveTo(-5, rightMidY - 3.5, -3, 1);
      ctx.closePath();
      ctx.fill();

      // 3. Neon Cyber Eye Spark (green/cyan)
      ctx.fillStyle = sparkColor;
      ctx.beginPath();
      ctx.arc(11, -1.2, 1.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const render = () => {
      // 60FPS lock: Pause rendering when tab is hidden
      if (document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }

      time += 0.016;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;
      const pCount = particles.length;
      const mouse = mouseRef.current;

      // STAGES OF THE SEQUENCE DRIVEN BY SCROLLPROGRESS (0 to 1):
      // Stage 1 (scroll 0.0 - 0.25): Particle portrait intact & shimmering
      // Stage 2 (scroll 0.25 - 0.65): Portrait dissolves into flying crows
      // Stage 3 (scroll 0.65 - 1.0): Crows disintegrate into streaming particles
      const portraitOpacity = Math.max(0, 1 - scrollProgress * 3.2);
      const crowStageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.12) / 0.5));
      const finalEmberStage = Math.max(0, Math.min(1, (scrollProgress - 0.5) / 0.5));

      // ─── RENDER PARTICLES (PORTRAIT FORMATION & FINAL DISINTEGRATION) ───
      if (portraitOpacity > 0.01 || finalEmberStage > 0.01) {
        for (let i = 0; i < pCount; i++) {
          const p = particles[i];

          // Entry interpolation with cubic ease out
          let px = p.startX + (p.homeX - p.startX) * entryProgress;
          let py = p.startY + (p.homeY - p.startY) * entryProgress;

          // Subtle harmonic micro-shimmer when portrait is formed
          if (entryProgress > 0.95) {
            px += Math.sin(time * 1.8 + p.phase) * 1.2;
            py += Math.cos(time * 1.6 + p.phase) * 1.2;

            // Cursor magnetic repulsion
            const dx = px - mouse.x;
            const dy = py - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 100 && dist > 1) {
              const force = (100 - dist) / 100;
              px += (dx / dist) * force * 24;
              py += (dy / dist) * force * 24;
            }
          }

          // Stage 3 Disintegration: particles scatter outward like quantum dust
          if (finalEmberStage > 0.01) {
            px += p.vx * finalEmberStage * 90 + Math.sin(time * 4 + i) * 15;
            py += p.vy * finalEmberStage * 140;
          }

          let alpha = p.alpha;
          if (finalEmberStage > 0.01) {
            alpha *= (1 - finalEmberStage * 0.95);
          } else {
            alpha *= portraitOpacity;
          }

          if (alpha > 0.02) {
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
            ctx.beginPath();
            ctx.arc(px, py, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // ─── RENDER FLYING CROWS (STAGE 2) & THEN DISSOLVE INTO CROWS' EMBERS (STAGE 3) ───
      const crows = crowsRef.current;
      const cCount = crows.length;

      if (crowStageProgress > 0.01) {
        for (let i = 0; i < cCount; i++) {
          const crow = crows[i];

          // Wing flapping
          const flap = Math.sin(time * crow.flapSpeed + crow.flapPhase);

          // Flight trajectory outward and downward
          const flightDistance = crowStageProgress * 1.8;
          crow.x = crow.homeX + crow.vx * flightDistance * 65;
          crow.y = crow.homeY + crow.vy * flightDistance * 85;

          // 3D perspective scale
          crow.scale = crow.baseScale * (1 + crowStageProgress * crow.z * 1.3);

          // Crow visibility fades as it dissolves into particles in Stage 3
          crow.alpha =
            Math.min(1, crowStageProgress * 3.5) *
            Math.max(0, 1 - finalEmberStage * 1.8);

          // Draw the flying crow
          if (crow.alpha > 0.02) {
            drawFlyingCrow(
              crow.x,
              crow.y,
              crow.scale,
              crow.angle,
              flap,
              crow.alpha,
              crow.sparkColor
            );
          }

          // STAGE 3: Crows disintegrate into streaming micro-particles / embers
          if (finalEmberStage > 0.05) {
            const emberCount = crow.embers.length;
            const emberAlpha = Math.max(0, (1 - finalEmberStage) * 0.9);

            for (let j = 0; j < emberCount; j++) {
              const ember = crow.embers[j];
              const ex = crow.x + ember.vx * finalEmberStage * 45;
              const ey = crow.y + ember.vy * finalEmberStage * 65;

              ctx.fillStyle = ember.color;
              ctx.globalAlpha = emberAlpha * ember.alpha;
              ctx.beginPath();
              ctx.arc(ex, ey, ember.size, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      ctx.globalAlpha = 1.0;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [scrollProgress, entryProgress]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
    >
      {/* Dynamic Point-Cloud Portrait & Morphing Crow Swarm Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* Atmospheric Vignette Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-[#07080B]/85 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07080B] via-transparent to-[#07080B] pointer-events-none opacity-90" />
    </div>
  );
};

export default SilverCrowParticleFlock;
