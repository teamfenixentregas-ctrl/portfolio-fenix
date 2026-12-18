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

function GradientASCII() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const characters = ' .:-=+*#%@';

    const mouse = { x: -1000, y: -1000 };

    let width = 0;
    let height = 0;
    let animationFrame;
    let frame = 0;
    let visible = true;

    const cellWidth = 9;
    const cellHeight = 13;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.font = '10px monospace';
      ctx.textBaseline = 'top';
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

    const draw = () => {
      if (!visible) return;

      ctx.clearRect(0, 0, width, height);

      const time = reducedMotion ? 0 : frame * 0.012;

      // CENTRO DEL EFECTO

      const centerX = width / 2;
      const centerY = height / 2;

      for (let y = 0; y < height; y += cellHeight) {
        for (let x = 0; x < width; x += cellWidth) {

          // DISTANCIA AL CENTRO

          const nx = (x - centerX) / (width * 0.5);
          const ny = (y - centerY) / (height * 0.5);

          // ZONAS DE LUZ CENTRALES

          const glow1 = Math.exp(
            -(nx * nx * 3.5 + ny * ny * 4)
          );

          const glow2 = Math.exp(
            -(
              Math.pow((nx - 0.3) * 2.2, 2) +
              Math.pow((ny + 0.1) * 2.5, 2)
            )
          );

          const glow3 = Math.exp(
            -(
              Math.pow((nx + 0.3) * 2.2, 2) +
              Math.pow((ny - 0.1) * 2.5, 2)
            )
          );

          let intensity = Math.min(
            1,
            glow1 * 0.55 +
            glow2 * 0.3 +
            glow3 * 0.3
          );

          // DESVANECIMIENTO HACIA LOS BORDES

          const edgeDistance = Math.max(
            Math.abs(nx),
            Math.abs(ny)
          );

          const edgeFade = Math.pow(
            Math.max(0, 1 - Math.pow(edgeDistance, 2)),
            2.5
          );

          intensity *= edgeFade;

          // INTERACCION CON EL CURSOR

          const mouseDistance = Math.hypot(
            x - mouse.x,
            y - mouse.y
          );

          const mouseEffect = Math.max(
            0,
            1 - mouseDistance / 150
          );

          intensity = Math.min(
            1,
            intensity + mouseEffect * 0.5
          );

          // ANIMACION SUAVE

          const variation = reducedMotion
            ? 0
            : Math.sin(x * 0.025 + y * 0.02 + time) * 0.05;

          intensity = Math.max(
            0,
            Math.min(1, intensity + variation * edgeFade)
          );

          // SE OCULTAN LOS CARACTERES MUY DEBILES

          if (intensity < 0.035) continue;

          const charIndex = Math.floor(
            intensity * (characters.length - 1)
          );

          const char = characters[charIndex];

          // DEGRADADO DOPAMINICO

          const colorPosition = (x / width);

          let red;
          let green;
          let blue;

          if (colorPosition < 0.33) {
            // Violeta a fucsia

            const t = colorPosition / 0.33;

            red = 167 + t * 88;
            green = 139 - t * 105;
            blue = 250 - t * 20;

          } else if (colorPosition < 0.66) {
            // Fucsia a rosa

            const t = (colorPosition - 0.33) / 0.33;

            red = 255;
            green = 34 + t * 100;
            blue = 230 + t * 25;

          } else {
            // Rosa a celeste

            const t = (colorPosition - 0.66) / 0.34;

            red = 255 - t * 105;
            green = 134 + t * 90;
            blue = 255;
          }

          ctx.fillStyle = `rgba(
            ${Math.round(red)},
            ${Math.round(green)},
            ${Math.round(blue)},
            ${intensity * 0.95}
          )`;

          ctx.fillText(char, x, y);
        }
      }

      if (!reducedMotion) {
        frame++;
        animationFrame = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;

      if (visible) {
        if (!reducedMotion) {
          cancelAnimationFrame(animationFrame);
          animationFrame = requestAnimationFrame(draw);
        } else {
          draw();
        }
      } else {
        cancelAnimationFrame(animationFrame);
      }
    });

    resize();

    observer.observe(canvas);

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    draw();

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);

      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="gradient-ascii-canvas"
      aria-hidden="true"
    />
  );
}

function WebProjects() {
  return (
    <section className="web-projects" id="proyectos-web">

      <GradientASCII />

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
