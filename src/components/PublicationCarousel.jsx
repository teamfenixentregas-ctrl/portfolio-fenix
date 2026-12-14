import { useState, useEffect } from 'react';
import './PublicationCarousel.css';

function PublicationCarousel() {
  const base = import.meta.env.BASE_URL;

  const images = Array.from({ length: 5 }, (_, index) => (
    `${base}publi_${index + 1}.jpg`
  ));

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="publication-section">

      {/* TEXTO IZQUIERDO */}

      <div className="publication-info">

        <span className="publication-label">
          COMUNICACIÓN VISUAL
        </span>

        <h2>
          Ideas que
          <br />
          comunican.
        </h2>

        <p>
          Cada publicación es una oportunidad para transmitir
          un mensaje, conectar con las personas y construir
          una identidad. Diseñamos piezas visuales que combinan
          creatividad, estrategia y comunicación para generar
          experiencias que no pasan desapercibidas.
        </p>

      </div>

      {/* CARRUSEL DERECHO */}

      <div className="publication-carousel">

        <div className="publication-image-container">

          {images.map((image, index) => (

            <img
              key={image}
              src={image}
              alt={`Diseño de publicación ${index + 1}`}
              className={`publication-image ${
                current === index ? 'visible' : ''
              }`}
              draggable="false"
            />

          ))}

        </div>

      </div>

    </section>
  );
}

export default PublicationCarousel;
