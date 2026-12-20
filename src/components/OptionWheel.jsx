import { useState, useEffect } from 'react';
import './OptionWheel.css';

const animales = [
  'Tigre',
  'Azabache',
  'Félix',
  'Magui',
  'León',
  'Ziva',
  'Cocky',
  'Bhaco',
  'Polo',
  'Alma',
  'Ángel',
  'Barby',
  'Robin',
  'Marley',
  'Marilin',
  'Lina',
  'Jesús',
  'Horacio',
  'Choco',
  'Chiqui',
  'Bonita',
  'Coca'
];

function OptionWheel() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSelected((prev) => (prev + 1) % animales.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="adoption-section">

      <div className="adoption-wheel-container">

        <div className="adoption-wheel">

          {animales.map((animal, index) => {

            let offset =
              (index - selected + animales.length) %
              animales.length;

            if (offset > animales.length / 2) {
              offset -= animales.length;
            }

            // Solo mostramos los elementos cercanos
            if (Math.abs(offset) > 3) return null;

            const distance = Math.abs(offset);

            const opacity =
              distance === 0 ? 1 :
              distance === 1 ? 0.65 :
              distance === 2 ? 0.35 : 0.15;

            return (
              <div
                key={animal}
                className={`wheel-item ${
                  offset === 0 ? 'active' : ''
                }`}
                style={{
                  '--offset': offset,
                  '--opacity': opacity
                }}
              >
                {animal}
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
          Dales un trabajo.
          <br />
          <span>Cambiales la vida.</span>
        </h2>

        <p>
          Adoptar es mucho más que darle un hogar a un animal.
          Es ofrecer amor, cuidado y una segunda oportunidad
          a quien más lo necesita, a cambio, ellos te daran
          compañia, alegría y lo que mas saben hacer.
        </p>

      </div>

    </section>
  );
}

export default OptionWheel;
