import { useState, useEffect } from 'react';
import './OptionWheel.css';

const animales = [
  'Luna',
  'Milo',
  'Nala',
  'Simón',
  'Mora',
  'Coco',
  'Nina',
  'León',
  'Olivia',
  'Toby'
];

function OptionWheel() {
  const [selected, setSelected] = useState(0);

  // La rueda avanza automáticamente
  useEffect(() => {
    const interval = setInterval(() => {
      setSelected((prev) => (prev + 1) % animales.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // Genera los elementos visibles alrededor del centro
  const visibleItems = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <section className="adoption-section">

      <div className="adoption-wheel-container">

        <div className="adoption-wheel">

          {visibleItems.map((offset) => {
            const index =
              (selected + offset + animales.length) %
              animales.length;

            return (
              <div
                key={`${selected}-${offset}`}
                className={`wheel-item ${
                  offset === 0 ? 'active' : ''
                }`}
                style={{
                  '--offset': offset
                }}
              >
                {animales[index]}
              </div>
            );
          })}

        </div>

      </div>

      <div className="adoption-info">

        <span className="adoption-label">
          UNA NUEVA OPORTUNIDAD
        </span>

        <h2>
          Cambiá una vida.
          <br />
          <span>Encontrá un amigo.</span>
        </h2>

        <p>
          Adoptar es mucho más que darle un hogar a un animal.
          Es ofrecer amor, cuidado y una segunda oportunidad
          a quien más lo necesita. Cada adopción transforma
          dos vidas: la de quien encuentra una familia y la
          de quien descubre el amor incondicional.
        </p>

      </div>

    </section>
  );
}

export default OptionWheel;
