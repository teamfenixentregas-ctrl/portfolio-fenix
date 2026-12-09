import { useEffect, useState } from 'react';
import './DesignGallery.css';

const diseños = [1, 2, 3, 4, 5];

function DesignGallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected]);

  return (
    <section className="design-gallery" id="disenos">

      <div className="design-gallery-heading">
        <p>DISEÑO Y CREATIVIDAD</p>
        <h2>Nuestros diseños</h2>
      </div>

      <div className="design-grid">

        {diseños.map((numero) => (
          <article
            className={`design-card design-card-${numero}`}
            key={numero}
          >

            <button
              className="design-card-button"
              onClick={() => setSelected(numero)}
              aria-label={`Ampliar diseño ${numero}`}
            >

              <img
                className="design-image design-original"
                src={`/disenio_${numero}.jpg`}
                alt={`Diseño ${numero}`}
                loading="lazy"
              />

              <img
                className="design-image design-mockup"
                src={`/mockup_${numero}.jpg`}
                alt={`Mockup del diseño ${numero}`}
                loading="lazy"
              />

            </button>

          </article>
        ))}

      </div>

      {selected !== null && (
        <div
          className="design-modal"
          onClick={() => setSelected(null)}
        >

          <button
            className="design-modal-close"
            onClick={() => setSelected(null)}
            aria-label="Cerrar imagen"
          >
            ×
          </button>

          <img
            className="design-modal-image"
            src={`/mix_${selected}.jpg`}
            alt={`Diseño ${selected} y su mockup`}
            onClick={(event) => event.stopPropagation()}
          />

        </div>
      )}

    </section>
  );
}

export default DesignGallery;
