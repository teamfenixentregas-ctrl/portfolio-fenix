import { useEffect, useRef } from 'react';
import './Particles.css';

const Particles = ({
  particleCount = 180,
  connectionDistance = 115,
  speed = 0.35
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    let animationId;

    const mouse = {
      x: -1000,
      y: -1000
    };

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let particles = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = Array.from(
        { length: particleCount },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 2.5 + 1.5,
          alpha: Math.random() * 0.7 + 0.2,
          phase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * speed,
          vy: (Math.random() - 0.5) * speed
        })
      );
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, i) => {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += 0.015;

          // Movimiento suave del cursor
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 130 && distance > 0) {
            const force = (130 - distance) / 130;

            p.x += (dx / distance) * force * 1.2;
            p.y += (dy / distance) * force * 1.2;
          }

          // Mantener las partículas dentro del canvas
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        // Parpadeo
        const opacity =
          p.alpha * (0.7 + Math.sin(p.phase) * 0.3);

        // Brillo
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255,255,255,${opacity})`;
        ctx.shadowBlur = 18;
        ctx.shadowColor = 'rgba(255,255,255,0.8)';
        ctx.fill();
        ctx.shadowBlur = 0;

        {/* // Conexiones entre partículas cercanas
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];

          const dx = p.x - other.x;
          const dy = p.y - other.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            const opacity =
              (1 - distance / connectionDistance) * 0.22;

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);

            ctx.strokeStyle = `rgba(255,255,255,${opacity})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      });
      */}

      if (!reducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    resize();
    draw();

    canvas.addEventListener('pointermove', handleMouseMove);
    canvas.addEventListener('pointerleave', handleMouseLeave);

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();

      canvas.removeEventListener('pointermove', handleMouseMove);
      canvas.removeEventListener('pointerleave', handleMouseLeave);
    };
  }, [particleCount, connectionDistance, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="particles-background"
      aria-hidden="true"
    />
  );
};

export default Particles;
