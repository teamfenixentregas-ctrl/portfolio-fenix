import { useRef } from 'react';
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

function Grainient() {
  const backgroundRef = useRef(null);

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    backgroundRef.current?.style.setProperty('--mouse-x', `${x}%`);
    backgroundRef.current?.style.setProperty('--mouse-y', `${y}%`);
  };

  const resetPointer = () => {
    backgroundRef.current?.style.setProperty('--mouse-x', '50%');
    backgroundRef.current?.style.setProperty('--mouse-y', '50%');
  };

  return (
    <div
      ref={backgroundRef}
      className="grainient-background"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-hidden="true"
    >
      <div className="grainient-layer layer-one" />
      <div className="grainient-layer layer-two" />
      <div className="grainient-cursor" />

      <svg className="grainient-noise" aria-hidden="true">
        <filter id="grainient-noise-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>

        <rect
          width="100%"
          height="100%"
          filter="url(#grainient-noise-filter)"
          opacity="0.22"
        />
      </svg>
    </div>
  );
}

function WebProjects() {
  return (
    <section className="web-projects" id="proyectos-web">

      {/* FONDO GRAINIENT */}

      <Grainient />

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
