import { useEffect, useRef } from 'react';
import './WebProjects.css';

const proyectos = [
  {
    nombre: 'Elena Vargas',
    logo: '/logo_1.webp',
    url: 'https://focal-phi-six.vercel.app/'
  },
  {
    nombre: 'Cerro Alto',
    logo: '/logo_2.webp',
    url: 'https://coffee-landing-page-coral.vercel.app/'
  },
  {
    nombre: 'Luz Pampeana',
    logo: '/logo_3.webp',
    url: 'http://v0-luz-pampeana.vercel.app/'
  }
];

/**
 * Construye el título con partículas tipográficas y suma una red neuronal
 * animada de nodos, conexiones y pulsos de datos. Todo corre en Canvas 2D.
 */
function CodeTextCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');

    if (!canvas || !section || !ctx) return undefined;

    const glyphs = '{}[]<>/\\=+*01:;_#$';
    const mouse = { x: -1000, y: -1000 };
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let fontSize = 100;
    let particles = [];
    let nodes = [];
    let frameId = 0;
    let frame = 0;
    let visible = false;
    let disposed = false;

    const random = (min, max) => Math.random() * (max - min) + min;

    const createParticles = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const mask = document.createElement('canvas');
      mask.width = Math.ceil(width);
      mask.height = Math.ceil(height);
      const maskCtx = mask.getContext('2d', { willReadFrequently: true });
      if (!maskCtx) return;

      fontSize = Math.min(148, Math.max(42, width * 0.115));
      maskCtx.font = `900 ${fontSize}px Arial, Helvetica, sans-serif`;
      maskCtx.textAlign = 'center';
      maskCtx.textBaseline = 'middle';

      const title = 'PÁGINAS WEB';
      const measuredWidth = maskCtx.measureText(title).width;
      if (measuredWidth > width * 0.88) {
        fontSize *= (width * 0.88) / measuredWidth;
        maskCtx.font = `900 ${fontSize}px Arial, Helvetica, sans-serif`;
      }

      const titleY = Math.min(height * 0.30, 245);
      maskCtx.fillStyle = '#ffffff';
      maskCtx.fillText(title, width / 2, titleY);

      const pixels = maskCtx.getImageData(0, 0, mask.width, mask.height).data;
      const sampleStep = width < 600 ? 7 : 8;
      const nextParticles = [];

      for (let y = 0; y < mask.height; y += sampleStep) {
        for (let x = 0; x < mask.width; x += sampleStep) {
          const alpha = pixels[(y * mask.width + x) * 4 + 3];
          if (alpha < 100) continue;

          nextParticles.push({
            tx: x,
            ty: y,
            x: x + random(-width * 0.34, width * 0.34),
            y: y + random(-height * 0.25, height * 0.25),
            glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
            phase: random(0, Math.PI * 2),
            alpha: random(0.55, 1)
          });
        }
      }

      particles = nextParticles;

      // Una malla irregular de nodos: más densa en desktop, liviana en móvil.
      const nodeCount = width < 600 ? 19 : Math.min(48, Math.max(34, Math.round(width / 29)));
      nodes = Array.from({ length: nodeCount }, (_, index) => {
        const x = random(24, Math.max(25, width - 24));
        const y = random(28, Math.max(29, height - 28));
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          phase: random(0, Math.PI * 2),
          speed: random(0.35, 1),
          radius: index % 7 === 0 ? random(2.1, 2.8) : random(1, 1.7),
          pulse: random(0, 1)
        };
      });

      if (reducedMotion) {
        particles.forEach((particle) => {
          particle.x = particle.tx;
          particle.y = particle.ty;
        });
      }
    };

    const drawCodeFragments = (time) => {
      if (width < 600) return;

      const snippets = [
        { x: width * 0.065, y: height * 0.43, lines: ['const signal = connect();', '01  // render interface'], tint: 'violet' },
        { x: width * 0.79, y: height * 0.45, lines: ['<section className="web">', '  nodes.map((node) => …'], tint: 'green' },
        { x: width * 0.07, y: height * 0.78, lines: ['if (creative) {', '  deploy();  // live'], tint: 'green' },
        { x: width * 0.79, y: height * 0.79, lines: ['010011 / 101101', 'neural_mesh.active'], tint: 'violet' }
      ];

      ctx.save();
      ctx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      snippets.forEach((snippet, index) => {
        const flicker = reducedMotion ? 1 : 0.82 + Math.sin(time * 0.018 + index * 2.1) * 0.12;
        ctx.globalAlpha = 0.24 * flicker;
        ctx.fillStyle = snippet.tint === 'green' ? '#9dffcb' : '#c5b5ff';
        snippet.lines.forEach((line, lineIndex) => {
          ctx.fillText(line, snippet.x, snippet.y + lineIndex * 14);
        });

        // Pequeño cursor de terminal y subrayado técnico.
        ctx.globalAlpha = 0.24 * flicker;
        ctx.fillRect(snippet.x, snippet.y + 32, 26 + (index % 3) * 10, 1);
        if (!reducedMotion && index === 1 && Math.floor(time / 32) % 2 === 0) {
          ctx.fillRect(snippet.x + 2, snippet.y + 29, 5, 9);
        }
      });
      ctx.restore();
    };

    const drawNeuralNetwork = (time) => {
      const maxDistance = width < 600 ? 108 : 164;
      const timeFactor = reducedMotion ? 0 : time;

      // Conexiones entre neuronas y pulsos que recorren los enlaces.
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!reducedMotion) {
          a.x = a.baseX + Math.sin(timeFactor * 0.00034 * a.speed + a.phase) * 10;
          a.y = a.baseY + Math.cos(timeFactor * 0.00029 * a.speed + a.phase) * 8;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distance = Math.hypot(dx, dy);
          if (distance > maxDistance) continue;

          const strength = 1 - distance / maxDistance;
          const alpha = 0.07 + strength * 0.19;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(174, 151, 255, ${alpha})`;
          ctx.lineWidth = 0.65 + strength * 0.35;
          ctx.stroke();

          // Un pulso luminoso breve, como un paquete de datos en tránsito.
          if (!reducedMotion && strength > 0.16) {
            const progress = (timeFactor * 0.00016 + a.pulse + b.phase * 0.035) % 1;
            const pulseX = a.x + dx * progress;
            const pulseY = a.y + dy * progress;
            ctx.beginPath();
            ctx.arc(pulseX, pulseY, 1.15, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(174, 230, 255, ${strength * 0.72})`;
            ctx.shadowColor = 'rgba(161, 190, 255, 0.8)';
            ctx.shadowBlur = 7;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      // Nodos con halo y núcleo brillante.
      nodes.forEach((node, index) => {
        const wave = reducedMotion ? 0 : Math.sin(timeFactor * 0.002 + node.phase) * 0.45;
        const radius = node.radius + wave * 0.25;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = index % 5 === 0
          ? 'rgba(142, 220, 255, 0.075)'
          : 'rgba(177, 151, 255, 0.07)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, Math.max(0.7, radius), 0, Math.PI * 2);
        ctx.fillStyle = index % 5 === 0
          ? 'rgba(167, 229, 255, 0.78)'
          : 'rgba(205, 190, 255, 0.72)';
        ctx.fill();
      });

      // El cursor se comporta como un nodo nuevo y enlaza con la red cercana.
      if (mouse.x > 0 && mouse.y > 0) {
        nodes.forEach((node) => {
          const distance = Math.hypot(node.x - mouse.x, node.y - mouse.y);
          if (distance > 205) return;
          const alpha = (1 - distance / 205) * 0.48;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(node.x, node.y);
          ctx.strokeStyle = `rgba(164, 220, 255, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        });

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(189, 226, 255, 0.75)';
        ctx.shadowColor = 'rgba(155, 192, 255, 0.8)';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const draw = (timestamp = 0) => {
      if (disposed || !visible) return;

      ctx.clearRect(0, 0, width, height);
      drawNeuralNetwork(timestamp);
      drawCodeFragments(timestamp);

      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const intro = reducedMotion ? 1 : Math.min(1, frame / 90);
      const glow = reducedMotion ? 0 : Math.sin(frame * 0.018) * 0.08;

      for (const particle of particles) {
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const distance = Math.hypot(dx, dy) || 1;
        const repel = Math.max(0, 1 - distance / 118);
        const force = repel * 27;

        const floatX = reducedMotion ? 0 : Math.sin(frame * 0.012 + particle.phase) * 1.15;
        const floatY = reducedMotion ? 0 : Math.cos(frame * 0.014 + particle.phase) * 1.15;
        const targetX = particle.tx + (dx / distance) * force + floatX;
        const targetY = particle.ty + (dy / distance) * force + floatY;

        const easing = reducedMotion ? 1 : 0.075;
        particle.x += (targetX - particle.x) * easing;
        particle.y += (targetY - particle.y) * easing;

        const hue = 238 + (particle.tx / Math.max(1, width)) * 43;
        const lightness = 72 + (intro * 5) + (glow * 18);
        ctx.fillStyle = `hsla(${hue}, 96%, ${lightness}%, ${particle.alpha * intro})`;
        ctx.fillText(particle.glyph, particle.x, particle.y);
      }

      if (!reducedMotion) {
        frame += 1;
        frameId = window.requestAnimationFrame(draw);
      }
    };

    const start = () => {
      if (disposed || !visible) return;
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      if (reducedMotion && visible) draw();
    };

    const handlePointerLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      if (reducedMotion && visible) draw();
    };

    const handleResize = () => {
      createParticles();
      if (visible) {
        if (reducedMotion) draw();
        else start();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else window.cancelAnimationFrame(frameId);
    }, { threshold: 0.08 });

    createParticles();
    observer.observe(section);
    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="code-text-canvas" aria-hidden="true" />;
}

function WebProjects() {
  return (
    <section className="web-projects" id="proyectos-web">
      <CodeTextCanvas />
      <div className="web-projects-tech-overlay" aria-hidden="true">
        <span className="web-projects-tech-label web-projects-tech-label--top-left">
          <i /> WEB / INTERFACE LAB <b>— 001</b>
        </span>
        <span className="web-projects-tech-label web-projects-tech-label--top-right">
          HTML <b>·</b> CSS <b>·</b> JS
        </span>
        <span className="web-projects-tech-label web-projects-tech-label--top-center">
          <i /> NEURAL MESH <b> / </b> LIVE RENDER
        </span>
        <span className="web-projects-tech-label web-projects-tech-label--bottom-left">
          DIGITAL EXPERIENCES / 2026
        </span>
        <span className="web-projects-tech-label web-projects-tech-label--bottom-right">
          SIGNAL <b>●</b> STABLE
        </span>
      </div>

      <div className="web-projects-content">
        <div className="web-projects-heading">
          <h2 className="web-projects-sr-only">Páginas Web</h2>
          <p className="web-projects-kicker">DISEÑO · DESARROLLO · EXPERIENCIAS DIGITALES</p>
        </div>

        <div className="web-projects-grid">
          {proyectos.map((proyecto, index) => (
            <a
              key={proyecto.nombre}
              href={proyecto.url}
              target="_blank"
              rel="noopener noreferrer"
              className="web-project"
              aria-label={`Visitar el proyecto ${proyecto.nombre}`}
            >
              <span className="web-project-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="web-project-logo-wrap">
                <img
                  src={proyecto.logo}
                  alt={`Logo de ${proyecto.nombre}`}
                  loading="lazy"
                />
              </span>
              <span className="web-project-meta">
                <span className="web-project-name">{proyecto.nombre}</span>
                <span className="web-project-visit">VISITAR <span aria-hidden="true">↗</span></span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WebProjects;
