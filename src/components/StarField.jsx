import { useEffect, useRef, useState } from 'react';

/**
 * StarField - Canvas-based animated starfield background
 * Renders 300 twinkling stars with parallax layers
 */
export default function StarField() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const starsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    // Generate stars in 3 parallax layers
    const generateStars = () => {
      starsRef.current = [];
      for (let i = 0; i < 300; i++) {
        const layer = Math.floor(Math.random() * 3); // 0=far, 1=mid, 2=near
        starsRef.current.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: layer === 0 ? Math.random() * 1 + 0.5 : layer === 1 ? Math.random() * 1.5 + 1 : Math.random() * 2 + 1.5,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.005,
          twinkleOffset: Math.random() * Math.PI * 2,
          layer,
          color: Math.random() > 0.9 ? '#a855f7' : Math.random() > 0.8 ? '#00d4ff' : '#ffffff',
        });
      }
    };

    generateStars();

    let t = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep space gradient bg
      const grad = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height));
      grad.addColorStop(0, '#0a0025');
      grad.addColorStop(0.5, '#050015');
      grad.addColorStop(1, '#020010');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Nebula clouds
      drawNebula(ctx, width * 0.2, height * 0.3, 200, 'rgba(168, 85, 247, 0.04)');
      drawNebula(ctx, width * 0.7, height * 0.6, 250, 'rgba(0, 212, 255, 0.03)');
      drawNebula(ctx, width * 0.5, height * 0.8, 180, 'rgba(236, 72, 153, 0.03)');

      // Draw stars
      starsRef.current.forEach(star => {
        const twinkle = Math.sin(t * star.twinkleSpeed + star.twinkleOffset);
        const currentOpacity = star.opacity * (0.6 + 0.4 * twinkle);
        ctx.globalAlpha = currentOpacity;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Glow for bright stars
        if (star.size > 2) {
          ctx.globalAlpha = currentOpacity * 0.3;
          ctx.fillStyle = star.color;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;
      t++;
      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      generateStars();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}

function drawNebula(ctx, x, y, radius, color) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
  grad.addColorStop(0, color);
  grad.addColorStop(1, 'transparent');
  ctx.globalAlpha = 1;
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * 0.6, 0.3, 0, Math.PI * 2);
  ctx.fill();
}
