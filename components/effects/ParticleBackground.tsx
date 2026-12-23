"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Particle = {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  vx: number;
  vy: number;
};

export function ParticleBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const node = canvas.current;
    const shell = node?.parentElement;
    const drawingContext = node?.getContext("2d");
    if (!node || !shell || !drawingContext) return;
    const element = node;
    const context = drawingContext;

    const fields = Array.from(shell.querySelectorAll<HTMLElement>(".star-field"));
    if (!fields.length) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let particles: Particle[] = [];
    let regions: DOMRect[] = [];

    function draw() {
      context.clearRect(0, 0, width, height);
      context.save();
      context.beginPath();
      for (const region of regions) context.rect(region.left, region.top, region.width, region.height);
      context.clip();
      context.fillStyle = "#ffffff";
      for (const particle of particles) {
        context.globalAlpha = particle.opacity;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }

    function animate(time: number) {
      frame = 0;
      if (motion.matches || document.hidden || !regions.length) return;
      if (!lastTime) lastTime = time;
      const elapsed = time - lastTime;
      if (elapsed >= 1000 / 30) {
        const seconds = Math.min(elapsed / 1000, 0.1);
        for (const particle of particles) {
          particle.x += particle.vx * seconds;
          particle.y += particle.vy * seconds;
          if (particle.x < -2) particle.x = width + 2;
          if (particle.x > width + 2) particle.x = -2;
          if (particle.y < -2) particle.y = height + 2;
          if (particle.y > height + 2) particle.y = -2;
        }
        draw();
        lastTime = time;
      }
      frame = requestAnimationFrame(animate);
    }

    function syncMotion() {
      if (document.hidden || motion.matches || !regions.length) stop();
      if (document.hidden) return;
      draw();
      if (!motion.matches && regions.length && !frame) frame = requestAnimationFrame(animate);
    }

    function updateRegions() {
      regions = fields.map(field => field.getBoundingClientRect()).filter(rect => (
        rect.bottom > 0 && rect.top < height && rect.right > 0 && rect.left < width
      ));
      syncMotion();
    }

    function resize() {
      const oldWidth = width;
      const oldHeight = height;
      const bounds = element.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      for (const particle of particles) {
        particle.x = particle.x / oldWidth * width;
        particle.y = particle.y / oldHeight * height;
      }
      const count = Math.max(28, Math.min(180, Math.round(width * height / 11000)));
      particles = particles.slice(0, count);
      while (particles.length < count) {
        const direction = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 9;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.45 + Math.random() * 0.5,
          opacity: 0.2 + Math.random() * 0.3,
          vx: Math.cos(direction) * speed,
          vy: Math.sin(direction) * speed,
        });
      }
      updateRegions();
    }

    resize();
    shell.dataset.particlesReady = "true";
    const observer = new ResizeObserver(updateRegions);
    fields.forEach(field => observer.observe(field));
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateRegions, { passive: true });
    document.addEventListener("visibilitychange", syncMotion);
    motion.addEventListener("change", syncMotion);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateRegions);
      document.removeEventListener("visibilitychange", syncMotion);
      motion.removeEventListener("change", syncMotion);
      context.clearRect(0, 0, width, height);
      delete shell.dataset.particlesReady;
    };
  }, [pathname]);

  return <canvas className="particle-background" ref={canvas} aria-hidden="true" />;
}
