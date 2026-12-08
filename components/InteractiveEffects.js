"use client";
import { useEffect, useRef } from "react";

export default function InteractiveEffects() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sections = document.querySelectorAll("[data-reveal]");
    let observer;
    if (!reducedMotion && "IntersectionObserver" in window) {
      root.classList.add("reveal-ready");
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      sections.forEach((section) => observer.observe(section));
    } else if (!reducedMotion) {
      sections.forEach((section) => section.classList.add("is-visible"));
    }

    if (!context) return () => observer?.disconnect();

    let width = 0;
    let height = 0;
    let frame;
    let meshColor;
    let accentColor;
    const pointer = { x: 0, y: 0, active: false };
    let particles = [];

    const refreshColors = () => {
      const styles = getComputedStyle(root);
      meshColor = styles.getPropertyValue("--mesh-rgb").trim();
      accentColor = styles.getPropertyValue("--mesh-accent-rgb").trim();
    };

    const render = () => {
      context.clearRect(0, 0, width, height);

      if (pointer.active && !reducedMotion) {
        const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 190);
        glow.addColorStop(0, `rgba(${meshColor}, .10)`);
        glow.addColorStop(1, `rgba(${meshColor}, 0)`);
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);
      }

      particles.forEach((particle) => {
        if (!reducedMotion) {
          if (pointer.active) {
            const dx = pointer.x - particle.x;
            const dy = pointer.y - particle.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 0 && distance < 180) {
              const force = (1 - distance / 180) * 0.012;
              particle.vx += dx * force;
              particle.vy += dy * force;
            }
          }

          particle.vx *= 0.986;
          particle.vy *= 0.986;
          const speed = Math.hypot(particle.vx, particle.vy);
          if (speed > 0.65) {
            particle.vx = (particle.vx / speed) * 0.65;
            particle.vy = (particle.vy / speed) * 0.65;
          }
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
          particle.x = Math.max(0, Math.min(width, particle.x));
          particle.y = Math.max(0, Math.min(height, particle.y));
        }
      });

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const first = particles[i];
          const second = particles[j];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);
          if (distance < 170) {
            context.beginPath();
            context.moveTo(first.x, first.y);
            context.lineTo(second.x, second.y);
            context.strokeStyle = `rgba(${meshColor}, ${(1 - distance / 170) * 0.3})`;
            context.lineWidth = 0.8;
            context.stroke();
          }
        }
      }

      if (pointer.active && !reducedMotion) {
        particles.forEach((particle) => {
          const distance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y);
          if (distance < 180) {
            context.beginPath();
            context.moveTo(pointer.x, pointer.y);
            context.lineTo(particle.x, particle.y);
            context.strokeStyle = `rgba(${accentColor}, ${(1 - distance / 180) * 0.4})`;
            context.lineWidth = 1;
            context.stroke();
          }
        });
      }

      particles.forEach((particle, index) => {
        context.beginPath();
        context.arc(particle.x, particle.y, index % 7 === 0 ? 2.2 : 1.6, 0, Math.PI * 2);
        context.fillStyle = index % 7 === 0
          ? `rgba(${accentColor}, .86)`
          : `rgba(${meshColor}, .86)`;
        context.fill();
      });
    };

    const animate = () => {
      render();
      if (!document.hidden) frame = requestAnimationFrame(animate);
    };

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const count = Math.min(120, Math.max(28, Math.round((width * height) / 10000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
      }));
      render();
    };

    const movePointer = (event) => {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };
    const leavePointer = () => { pointer.active = false; };
    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = undefined;
      } else if (!reducedMotion) {
        frame = requestAnimationFrame(animate);
      }
    };

    refreshColors();
    resize();
    const themeObserver = new MutationObserver(refreshColors);
    themeObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", movePointer, { passive: true });
    window.addEventListener("pointerleave", leavePointer);
    document.addEventListener("visibilitychange", handleVisibility);
    if (!reducedMotion && !document.hidden) frame = requestAnimationFrame(animate);

    return () => {
      observer?.disconnect();
      themeObserver.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", movePointer);
      window.removeEventListener("pointerleave", leavePointer);
      document.removeEventListener("visibilitychange", handleVisibility);
      root.classList.remove("reveal-ready");
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-mesh" aria-hidden="true" />;
}
