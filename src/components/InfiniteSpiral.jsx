import './InfiniteSpiral.css';

function InfiniteSpiral() {
  const base = import.meta.env.BASE_URL;

  const stickers = Array.from({ length: 8 }, (_, index) => {
    const angle = (index * 360) / 8;

    return {
      id: index + 1,
      src: `${base}sticker_${index + 1}.png`,
      angle,
      vertical: (index - 3.5) * 65
    };
  });

  return (
    <section className="spiral-section">

      {/* TEXTO IZQUIERDO */}

      <div className="spiral-info">

        <span className="spiral-label">
          CREATIVIDAD SIN LÍMITES
        </span>

        <h2>
          Las ideas
          <br />
          cobran vida.
        </h2>

        <p>
          Exploramos nuevas formas de comunicar, experimentar
          y crear. Cada proyecto es una oportunidad para
          transformar una idea en algo visualmente único,
          combinando creatividad, diseño y movimiento.
        </p>

      </div>

      {/* ESPIRAL 3D */}

      <div className="spiral-visual">

        <div className="spiral-perspective">

          <div className="spiral-rotation">

            {stickers.map((sticker) => (

              <div
                className="spiral-image"
                key={sticker.id}
                style={{
                  '--angle': `${sticker.angle}deg`,
                  '--vertical': `${sticker.vertical}px`
                }}
              >

                <img
                  src={sticker.src}
                  alt={`Sticker creativo ${sticker.id}`}
                  draggable="false"
                />

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default InfiniteSpiral;
