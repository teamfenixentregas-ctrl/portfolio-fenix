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

function WebProjects() {
  return (
    <section className="web-projects" id="proyectos-web">

      <div className="web-projects-heading">
        <p>NUESTROS PROYECTOS</p>
        <h2>Diseñamos experiencias digitales.</h2>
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

            <span className="web-project-name">
              {proyecto.nombre}
              <span className="external-arrow"> ↗</span>
            </span>

          </a>
        ))}

      </div>

    </section>
  );
}

export default WebProjects;
