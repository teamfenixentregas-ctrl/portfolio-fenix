import { useEffect, useRef } from 'react';
import './WebProjects.css';

const proyectos = [
  {
    nombre: 'Elena Vargas',
    logo: '/logo_1.png',
    url: 'https://focal-phi-six.vercel.app/'
  },
  {
    nombre: 'Cerro Alto',
    logo: '/logo_2.png',
    url: 'https://coffee-landing-page-coral.vercel.app/'
  },
  {
    nombre: 'Luz Pampeana',
    logo: '/logo_3.png',
    url: 'http://v0-luz-pampeana.vercel.app/'
  }
];

function ParticleRays() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    let animationFrame;
    let particles = [];
    let width = 0;
    let height = 0;
    let lastTime = 0;

    const rayCount = 30;
    const spread = 2.2;
    const speed = 0.3;
    const particleSize = 0.9;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 650;

      const particleCount = isMobile ? 4000 : 15000;

      particles = Array.from(
        { length: particleCount },
        () => {
          const angle = -Math.PI / 2 +
            (Math.random() - 0.5) * spread;

          const distance = Math.random() * Math.max(width, height);

          return {
            angle,
            distance,
            size: Math.random() * particleSize + 0.2,
            alpha: Math.random() * 0.7 + 0.2,
            speed: Math.random() * 0.7 + 0.3
          };
        }
      );
    };

    const drawRays = () => {
      const originX = width / 2;
      const originY = height * 0.95;

      ctx.save();

      ctx.globalCompositeOperation = 'screen';

      for (let i = 0; i < rayCount; i++) {
        const angle =
          -Math.PI / 2 +
          ((i / (rayCount - 1)) - 0.5) * spread;

        const endX = originX + Math.cos(angle) * height * 1.8;
        const endY = originY + Math.sin(angle) * height * 1.8;

        const gradient = ctx.createLinearGradient(
          originX,
          originY,
          endX,
          endY
        );

        gradient.addColorStop(0, 'rgba(211, 230, 255, 0.12)');
        gradient.addColorStop(0.35, 'rgba(211, 230, 255, 0.055)');
        gradient.addColorStop(1, 'rgba(211, 230, 255, 0)');

        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(endX, endY);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawParticles = (delta) => {
      const originX = width / 2;
      const originY = height * 0.95;

      ctx.save();

      ctx.globalCompositeOperation = 'screen';

      for (const particle of particles) {
        const angle = particle.angle;

        const x =
          originX + Math.cos(angle) * particle.distance;

        const y =
          originY + Math.sin(angle) * particle.distance;

        const alpha =
          particle.alpha *
          Math.max(0, 1 - particle.distance / (height * 1.8));

        if (alpha > 0.01) {
          ctx.beginPath();

          ctx.arc(
            x,
            y,
            particle.size,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.fill();
        }

        if (!reducedMotion) {
          particle.distance +=
            speed * particle.speed * delta * 0.06;
        }

        if (particle.distance > height * 1.8) {
          particle.distance = Math.random() * 35;

          particle.angle =
            -Math.PI / 2 +
            (Math.random() - 0.5) * spread;

          particle.alpha = Math.random() * 0.7 + 0.2;
        }
      }

      ctx.restore();
    };

    const draw = (time = 0) => {
      const delta = lastTime
        ? Math.min(time - lastTime, 32)
        : 16;

      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      drawRays();
      drawParticles(delta);

      if (!reducedMotion) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    resizeCanvas();
    draw();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-rays-canvas"
      aria-hidden="true"
    />
  );
}

function WebProjects() {
  return (
    <section className="web-projects" id="proyectos-web">

      {/* FONDO ANIMADO */}

      <ParticleRays />

      {/* CONTENIDO */}

      <div className="web-projects-content">

        <div className="web-projects-heading">
          <h2>Páginas Web</h2>
        </div>

        <div className="web-projects-grid">

          {proyectos.map((proyecto, index) => (
            <a
              key={index}
              href={proyecto.url}
              target="_blank"
              rel="noopener noreferrer"
              className="web-project"
              aria-label={`Visitar ${proyecto.nombre}`}
            >
              <img
                src={proyecto.logo}
                alt={`Logo de ${proyecto.nombre}`}
                loading="lazy"
              />
            </a>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WebProjects;
