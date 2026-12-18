import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './ModelGallery.css';

const modelos = [1, 2, 3, 4, 5];

function ModelGallery() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(null);

  const previousModel = () => {
    setActive((current) =>
      (current - 1 + modelos.length) % modelos.length
    );
  };

  const nextModel = () => {
    setActive((current) =>
      (current + 1) % modelos.length
    );
  };

  const previousModal = (event) => {
    event.stopPropagation();

    setSelected((current) =>
      (current - 1 + modelos.length) % modelos.length
    );
  };

  const nextModal = (event) => {
    event.stopPropagation();

    setSelected((current) =>
      (current + 1) % modelos.length
    );
  };

  // Navegacion con teclado
  useEffect(() => {
    if (selected === null) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }

      if (event.key === 'ArrowRight') {
        setSelected((current) =>
          (current + 1) % modelos.length
        );
      }

      if (event.key === 'ArrowLeft') {
        setSelected((current) =>
          (current - 1 + modelos.length) % modelos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected]);

  return (
    <section className="model-gallery">

      {/* TITULO */}

      <div className="model-gallery-heading">
        <p>MODELADO Y ANIMACION</p>
        <h2>Diseños 3D</h2>
      </div>

      {/* TELEVISOR */}

      <div className="model-tv-container">

        <div className="model-tv-stage">

          {/* IMAGEN DEL TELEVISOR */}

          <img
            src="/tv_1.png"
            alt="Televisor"
            className="model-tv-frame"
          />

          {/* PANTALLA Y MODELOS */}

          <div className="model-tv-screen">

            {/* VIDEO CON EFECTO DE CAMBIO DE CANAL */}

            <AnimatePresence mode="wait">
              <motion.video
                key={active}
                src={`/360_${modelos[active]}.mp4`}
                className="model-tv-gif"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"

                initial={{
                  opacity: 0,
                  scaleY: 0.01,
                  scaleX: 0.8,
                  filter: 'brightness(5)'
                }}

                animate={{
                  opacity: 1,
                  scaleY: 1,
                  scaleX: 1,
                  filter: 'brightness(1)'
                }}

                exit={{
                  opacity: 0,
                  scaleY: 0.01,
                  scaleX: 0.8,
                  filter: 'brightness(5)'
                }}

                transition={{
                  duration: 0.35,
                  ease: 'easeInOut'
                }}

                onClick={() => setSelected(active)}
              />
            </AnimatePresence>

            {/* INTERFERENCIA DE TELEVISOR */}

            <AnimatePresence mode="wait">
              <motion.div
                key={`static-${active}`}
                className="model-tv-transition"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            </AnimatePresence>

            {/* FLECHA IZQUIERDA */}

            <button
              className="model-tv-arrow left"
              onClick={previousModel}
              aria-label="Modelo anterior"
            >
              <span />
            </button>

            {/* FLECHA DERECHA */}

            <button
              className="model-tv-arrow right"
              onClick={nextModel}
              aria-label="Modelo siguiente"
            >
              <span />
            </button>

          </div>

        </div>

        {/* CONTADOR */}

        <div className="model-counter">
          <span>
            {String(active + 1).padStart(2, '0')}
          </span>

          <span className="model-counter-line" />

          <span>
            {String(modelos.length).padStart(2, '0')}
          </span>
        </div>

        <p className="model-hint">
          Seleccioná un modelo para visualizarlo en detalle
        </p>

      </div>

      {/* VENTANA AMPLIADA */}

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            className="model-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
          >

            {/* CERRAR */}

            <button
              className="model-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Cerrar ventana"
            >
              ×
            </button>

            {/* FLECHA ANTERIOR */}

            <button
              className="model-modal-arrow left"
              onClick={previousModal}
              aria-label="Modelo anterior"
            >
              ‹
            </button>

            {/* VIDEO AMPLIADO */}

            <AnimatePresence mode="wait">
              <motion.video
                key={selected}
                src={`/360_${modelos[selected]}.mp4`}
                className="model-modal-gif"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"

                initial={{
                  opacity: 0,
                  scale: 0.95
                }}

                animate={{
                  opacity: 1,
                  scale: 1
                }}

                exit={{
                  opacity: 0,
                  scale: 0.95
                }}

                transition={{
                  duration: 0.25
                }}

                onClick={(event) => event.stopPropagation()}
              />
            </AnimatePresence>

            {/* FLECHA SIGUIENTE */}

            <button
              className="model-modal-arrow right"
              onClick={nextModal}
              aria-label="Modelo siguiente"
            >
              ›
            </button>

            {/* CONTADOR */}

            <div className="model-modal-counter">
              {String(selected + 1).padStart(2, '0')}
              {' / '}
              {String(modelos.length).padStart(2, '0')}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default ModelGallery;
