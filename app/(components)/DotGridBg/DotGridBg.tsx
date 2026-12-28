"use client";

import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
}

interface Dot {
  baseX: number;
  baseY: number;
  offsetX: number;
  offsetY: number;
  glow: number;
  scale: number;
}

export default function DotGridBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const spacing = 30; // Distance between dots
    const baseRadius = 1.45; // Default dot radius
    const hoverRadius = 185; // Radius of mouse interaction
    const maxMousePush = 18; // Magnetic push from cursor
    const rippleWidth = 95; // Thickness of each shockwave ring
    const maxRipplePush = 18; // Physical outward push from ripples

    let animationFrameId: number;
    let spawnTimeoutId: ReturnType<typeof setTimeout>;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let lastTime = performance.now();

    let dots: Dot[] = [];
    const ripples: Ripple[] = [];

    const mouse = { x: -9999, y: -9999 };
    const smoothMouse = { x: -9999, y: -9999 };

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          dots.push({
            baseX: x,
            baseY: y,
            offsetX: 0,
            offsetY: 0,
            glow: 0,
            scale: 0,
          });
        }
      }
    };

    const spawnRipple = (x?: number, y?: number) => {
      if (ripples.length >= 4) return;
      ripples.push({
        x: x ?? Math.random() * width,
        y: y ?? Math.random() * height,
        radius: 0,
        maxRadius: 320 + Math.random() * 260,
        speed: 140 + Math.random() * 60, // Pixels per second
      });
    };

    const scheduleNextRipple = () => {
      const delay = 1400 + Math.random() * 1600;
      spawnTimeoutId = setTimeout(() => {
        spawnRipple();
        scheduleNextRipple();
      }, delay);
    };

    const handleResize = () => buildGrid();

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const handleClick = (e: MouseEvent) => {
      spawnRipple(e.clientX, e.clientY);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("click", handleClick);

    buildGrid();
    spawnRipple();
    scheduleNextRipple();

    const draw = (nowMs: number) => {
      // Delta time in seconds (capped so tab-switching doesn't jump)
      const dt = Math.min((nowMs - lastTime) * 0.001, 0.05);
      lastTime = nowMs;
      const now = nowMs * 0.001;

      ctx.clearRect(0, 0, width, height);

      // Update active ripples smoothly using delta time
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const progress = r.radius / r.maxRadius;
        r.radius += r.speed * dt * (1 - progress * 0.45);
        if (r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      // Frame-rate independent smoothing for mouse position
      const mouseEase = 1 - Math.exp(-6 * dt);
      if (mouse.x === -9999) {
        smoothMouse.x = -9999;
        smoothMouse.y = -9999;
      } else if (smoothMouse.x === -9999) {
        smoothMouse.x = mouse.x;
        smoothMouse.y = mouse.y;
      } else {
        smoothMouse.x += (mouse.x - smoothMouse.x) * mouseEase;
        smoothMouse.y += (mouse.y - smoothMouse.y) * mouseEase;
      }

      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";
      const accentRGB = isLight ? "101, 163, 13" : "163, 230, 53"; // #a3e635
      const baseRGB = isLight ? "0, 0, 0" : "255, 255, 255";

      // Frame-rate independent dot easing (lower = smoother/floatier)
      const posEase = 1 - Math.exp(-5.5 * dt);
      const glowEase = 1 - Math.exp(-4.5 * dt);

      // Animate and render each dot smoothly (no cursor ring)
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let targetX = 0;
        let targetY = 0;
        let targetGlow = 0;
        let targetScale = 0;

        // 1. Shockwave ripple forces
        for (let j = 0; j < ripples.length; j++) {
          const r = ripples[j];
          const rx = dot.baseX - r.x;
          const ry = dot.baseY - r.y;
          const distToCenter = Math.sqrt(rx * rx + ry * ry);
          const distToEdge = Math.abs(distToCenter - r.radius);

          if (distToEdge < rippleWidth && distToCenter > 0) {
            const ringFactor = 1 - distToEdge / rippleWidth;
            const lifeFade = Math.pow(1 - r.radius / r.maxRadius, 0.85);
            const strength = Math.sin(ringFactor * Math.PI * 0.5) * lifeFade;

            const push = strength * maxRipplePush;
            targetX += (rx / distToCenter) * push;
            targetY += (ry / distToCenter) * push;

            if (strength > targetGlow) targetGlow = strength;
            if (strength * 2.4 > targetScale) targetScale = strength * 2.4;
          }
        }

        // 2. Magnetic mouse hover forces + gentle breathing wave
        if (smoothMouse.x !== -9999) {
          const dx = dot.baseX - smoothMouse.x;
          const dy = dot.baseY - smoothMouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < hoverRadius && dist > 0) {
            const strength = 1 - dist / hoverRadius;
            const eased = strength * strength;

            const wave = Math.sin(dist * 0.06 - now * 2.8) * 0.5 + 0.5;
            const push = eased * (maxMousePush + wave * 4);

            targetX += (dx / dist) * push;
            targetY += (dy / dist) * push;

            const mouseGlow = Math.min(
              1,
              0.35 + strength * 0.65 + wave * strength * 0.15,
            );
            if (mouseGlow > targetGlow) targetGlow = mouseGlow;
            targetScale = Math.max(targetScale, eased * (3.2 + wave * 1.1));
          }
        }

        // Smooth interpolation
        dot.offsetX += (targetX - dot.offsetX) * posEase;
        dot.offsetY += (targetY - dot.offsetY) * posEase;
        dot.glow += (targetGlow - dot.glow) * glowEase;
        dot.scale += (targetScale - dot.scale) * posEase;

        const drawX = dot.baseX + dot.offsetX;
        const drawY = dot.baseY + dot.offsetY;
        const radius = baseRadius + dot.scale;

        const color =
          dot.glow > 0.03
            ? `rgba(${accentRGB}, ${Math.min(1, (isLight ? 0.18 : 0.15) + dot.glow * 0.85)})`
            : `rgba(${baseRGB}, ${isLight ? 0.1 : 0.09})`;

        ctx.beginPath();
        ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(spawnTimeoutId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="dot-grid-canvas" aria-hidden="true" />
  );
}
