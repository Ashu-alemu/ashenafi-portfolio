"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; radius: number; alpha: number };
const MOBILE_PARTICLE_CAP = 42;
const DESKTOP_PARTICLE_CAP = 86;

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    const pointer = { x: 0, y: 0, active: false };

    const createParticles = () => {
      const area = width * height;
      const count = Math.min(width < 640 ? MOBILE_PARTICLE_CAP : DESKTOP_PARTICLE_CAP, Math.max(18, Math.round(area / 19000)));
      particles = Array.from({ length: count }, () => ({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16, radius: Math.random() * 1.4 + 0.45, alpha: Math.random() * 0.42 + 0.16 }));
    };
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };
    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const drift = time * 0.00018;
      particles.forEach((particle) => {
        particle.x += particle.vx + Math.sin(drift + particle.y * 0.005) * 0.035;
        particle.y += particle.vy + Math.cos(drift + particle.x * 0.004) * 0.025;
        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = height + 10;
        if (particle.y > height + 10) particle.y = -10;
        if (pointer.active) {
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 150 && distance > 0) {
            const force = (1 - distance / 150) * 0.018;
            particle.vx += dx * force;
            particle.vy += dy * force;
          }
        }
        particle.vx *= 0.995;
        particle.vy *= 0.995;
        context.beginPath();
        context.fillStyle = `rgba(161, 213, 255, ${particle.alpha})`;
        context.shadowBlur = 10;
        context.shadowColor = "rgba(102, 218, 232, .55)";
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
      context.shadowBlur = 0;
      for (let index = 0; index < particles.length; index += 1) {
        for (let next = index + 1; next < particles.length; next += 1) {
          const first = particles[index];
          const second = particles[next];
          const dx = first.x - second.x;
          const dy = first.y - second.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > 126) continue;
          const opacity = (1 - distance / 126) * 0.13;
          const line = context.createLinearGradient(first.x, first.y, second.x, second.y);
          line.addColorStop(0, `rgba(113, 220, 230, ${opacity})`);
          line.addColorStop(1, `rgba(196, 135, 240, ${opacity})`);
          context.strokeStyle = line;
          context.lineWidth = 0.65;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.stroke();
        }
      }
      animationFrame = window.requestAnimationFrame(draw);
    };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = pointer.x >= 0 && pointer.x <= width && pointer.y >= 0 && pointer.y <= height;
    };
    const onPointerLeave = () => { pointer.active = false; };
    const onVisibilityChange = () => {
      if (document.hidden) window.cancelAnimationFrame(animationFrame);
      else animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    animationFrame = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return <canvas className="particle-field" ref={canvasRef} aria-hidden="true" />;
}
