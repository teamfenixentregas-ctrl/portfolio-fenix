import { useState, useRef, useEffect, useCallback } from 'react';
import './OptionWheel.css';

const perros = [
  'Luna',
  'Milo',
  'Toby',
  'Mora',
  'Rocky',
  'Nina',
  'Simón',
  'Lola',
  'Bruno',
  'Coco',
  'Frida',
  'Oliver'
];

const mod = (n, m) => ((n % m) + m) % m;

function OptionWheel() {
  const [position, setPosition] = useState(0);
  const wheelRef = useRef(null);
  const touchStart = useRef(null);

  const moveWheel = useCallback((amount) => {
    setPosition((previous) => mod(previous + amount, perros.length));
  }, []);

  useEffect(() => {
    const wheel = wheelRef.current;
    if (!wheel) return;

    const handleWheel = (event) => {
      event.preventDefault();

      const delta = Math.abs(event.deltaY) > Math.abs(event.deltaX)
        ? event.deltaY
        : event.deltaX;

      moveWheel(delta * 0.004);
    };

    wheel.addEventListener('wheel', handleWheel, {
      passive: false
    });

    return () => {
      wheel.removeEventListener('wheel', handleWheel);
    };
  }, [moveWheel]);

  const center = Math.round(position);
  const fraction = position - center;

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveWheel(1);
    }

    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      moveWheel(-1);
    }
  };

  const handleTouchStart = (event) => {
    touchStart.current = event.touches[0].clientY;
  };

  const handleTouchMove = (event) => {
    if (touchStart.current === null) return;

    const currentY = event.touches[0].clientY;
    const difference = touchStart.current - currentY;

    if (Math.abs(difference) > 2) {
      moveWheel(difference * 0.025);
      touchStart.current = currentY;
    }
  };

  const handleTouchEnd = () => {
    touchStart.current = null;
  };

  return (
    <section className="adoption-wheel-section">

      <div className="adoption-wheel-layout">

        {/* RUEDA DE NOMBRES */}

        <div
          className="adoption-wheel-area"
          ref={wheelRef}
          tabIndex={0}
          role="group"
          aria-label="Rueda interactiva de nombres de perros adoptados. Usa las flechas para girar."
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >

          <div className="adoption-wheel-label">
            HISTORIAS QUE ENCONTRARON UN HOGAR
          </div>

          <div className="adoption-wheel">

            {Array.from({ length: 9 }, (_, i) => {
              const slot = i - 4;
              const relative = slot - fraction;
              const index = mod(center + slot, perros.length);

              const distance = Math.abs(relative);
              const opacity = Math.max(0, 1 - distance * 0.19);
              const scale = Math.max(0.68, 1 - distance * 0.075);

              return (
                <div
                  className={`adoption-wheel-item ${
                    Math.abs(relative) < 0.5 ? 'active' : ''
                  }`}
                  key={slot}
                  style={{
                    transform: `
                      translateY(${relative * 67}px)
                      rotateX(${relative * -8}deg)
                      scale(${scale})
                    `,
                    opacity,
                    zIndex: 10 - Math.round(distance)
                  }}
                >
                  {perros[index]}
                </div>
              );
            })}

          </div>

          <div className="adoption-wheel-indicator">
            <span />
            <span />
          </div>

          <div className="adoption-wheel-instruction">
            DESLIZÁ SOBRE LA RUEDA
          </div>

        </div>

        {/* TEXTO SOBRE ADOPCION */}

        <div className="adoption-wheel-text">

          <span className="adoption-eyebrow">
            HOCICOS CONTENTOS · ADOPCIÓN
          </span>

          <h2>
            UNA ADOPCIÓN
            <br />
            CAMBIA DOS VIDAS.
          </h2>

          <p>
            Detrás de cada nombre hay una historia,
            una oportunidad y una familia que decidió
            abrirle las puertas de su hogar.
          </p>

          <p>
            En Hocicos Contentos creemos que todos
            los animales merecen una segunda oportunidad.
            Adoptar no es solamente darle un hogar a un
            animal, es ganar un compañero para toda la vida.
          </p>

          <div className="adoption-wheel-footer">
            <span>12 HISTORIAS</span>
            <span>INFINITAS OPORTUNIDADES</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default OptionWheel;
