import { useState, useEffect } from 'react';
import './PublicationCarousel.css';

function PublicationCarousel() {
  const base = import.meta.env.BASE_URL;

  const images = Array.from({ length: 5 }, (_, index) => (
    `${base}publi_${index + 1}.jpg`
  ));

  const [current, setCurrent] = useState(0);
  const [dimensions, setDimensions] = useState(null);

  useEffect(() => {
    const image = new Image();

    image.src = images[current];

    image.onload = () => {
      setDimensions({
        width: image.naturalWidth,
        height: image.naturalHeight
      });
    };
  }, [current]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="publication-section">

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

      <div className="publication-carousel">

        <div
          className="publication-image-container"
          style={{
            aspectRatio: dimensions
              ? `${dimensions.width} / ${dimensions.height}`
              : '1 / 1',
            width: '100%',
            maxWidth: dimensions
              ? `${Math.min(650, 75 * dimensions.width / dimensions.height)}vh`
              : '460px'
          }}
        >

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
