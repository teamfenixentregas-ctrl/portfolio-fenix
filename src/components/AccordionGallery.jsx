import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './AccordionGallery.css';

const imagenes = [
  { id: 1, titulo: 'Identidad visual' },
  { id: 2, titulo: 'Logotipo' },
  { id: 3, titulo: 'Paleta de colores' },
  { id: 4, titulo: 'Tipografía' },
  { id: 5, titulo: 'Aplicaciones' }
];

function AccordionGallery() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(null);

  // Navegación con teclado en la ventana ampliada
  useEffect(() => {
    if (selected === null) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }

      if (event.key === 'ArrowRight') {
        setSelected((current) => (current + 1) % imagenes.length);
      }

      if (event.key === 'ArrowLeft') {
        setSelected((current) =>
          (current - 1 + imagenes.length) % imagenes.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected]);

  const previousImage = () => {
    setSelected((current) =>
      (current - 1 + imagenes.length) % imagenes.length
    );
  };

  const nextImage = () => {
    setSelected((current) =>
      (current + 1) % imagenes.length
    );
  };

  return (
    <section className="accordion-gallery" id="identidad-visual">

      {/* TITULO */}

      <div className="accordion-heading">
        <p>IDENTIDAD Y DISEÑO</p>
        <h2>Identidad visual</h2>
      </div>

      {/* ACORDEON */}

      <div className="accordion-container">

        {imagenes.map((imagen, index) => (
          <motion.article
            className={`accordion-panel ${
              active === index ? 'active' : ''
            }`}
            key={imagen.id}
            animate={{
              flex: active === index ? 4 : 1
            }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1]
            }}
          >

            <button
              className="accordion-panel-trigger"
              onClick={() => setActive(index)}
              aria-label={`Mostrar ${imagen.titulo}`}
              aria-expanded={active === index}
            >

              <img
                src={`/iv_${imagen.id}.jpg`}
                alt={imagen.titulo}
                className="accordion-panel-image"
                loading="lazy"
              />

              <div className="accordion-panel-overlay" />

              <div className="accordion-panel-content">

                <span className="accordion-number">
                  0{imagen.id}
                </span>

                <h3>{imagen.titulo}</h3>

                <AnimatePresence>
                  {active === index && (
                    <motion.span
                      className="accordion-view"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.3 }}
                    >
                      Ver imagen completa
                    </motion.span>
                  )}
                </AnimatePresence>

              </div>

            </button>

            {active === index && (
              <button
                className="accordion-expand"
                onClick={() => setSelected(index)}
                aria-label={`Ampliar ${imagen.titulo}`}
              >
                <span>+</span>
              </button>
            )}

          </motion.article>
        ))}

      </div>

      {/* VENTANA AMPLIADA */}

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="accordion-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
          >

            {/* CERRAR */}

            <button
              className="accordion-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Cerrar ventana"
            >
              ×
            </button>

            {/* ANTERIOR */}

            <button
              className="accordion-modal-arrow left"
              onClick={(event) => {
                event.stopPropagation();
                previousImage();
              }}
              aria-label="Imagen anterior"
            >
              ‹
            </button>

            {/* IMAGEN */}

            <AnimatePresence mode="wait">
              <motion.img
                key={selected}
                src={`/iv_${imagenes[selected].id}.jpg`}
                alt={imagenes[selected].titulo}
                className="accordion-modal-image"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={(event) => event.stopPropagation()}
              />
            </AnimatePresence>

            {/* SIGUIENTE */}

            <button
              className="accordion-modal-arrow right"
              onClick={(event) => {
                event.stopPropagation();
                nextImage();
              }}
              aria-label="Imagen siguiente"
            >
              ›
            </button>

            {/* CONTADOR */}

            <div className="accordion-modal-counter">
              {String(selected + 1).padStart(2, '0')}
              {' / '}
              {String(imagenes.length).padStart(2, '0')}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default AccordionGallery;
