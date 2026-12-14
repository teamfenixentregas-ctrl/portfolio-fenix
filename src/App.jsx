import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import BlurText from './components/BlurText';
import Particles from './components/Particles';
import ReelCarousel from './components/ReelCarousel';
import WebProjects from './components/WebProjects';
import DesignGallery from './components/DesignGallery';
import AccordionGallery from './components/AccordionGallery';
import ModelGallery from './components/ModelGallery';
import CampaignSection from './components/CampaignSection';
import OptionWheel from './components/OptionWheel';
import ParagraphSection from './components/ParagraphSection';
import InfiniteSpiral from './components/InfiniteSpiral';
import PublicationCarousel from './components/PublicationCarousel';
import CenterParagraph from './components/CenterParagraph';
import YouTubePlayer from './components/YouTubePlayer';
import LogoSection from './components/LogoSection';
import './App.css';

const integrantes = [
  {
    nombre: 'Evelyn Gomez Romero',
    descripcion: 'colocar un texto representativo',
    foto: '/foto_1.jpg',
    invertido: false
  },
  {
    nombre: 'Tomás Martorello',
    descripcion: 'colocar un texto representativo',
    foto: '/foto_2.jpg',
    invertido: true
  },
  {
    nombre: 'Tomás Rein',
    descripcion: 'colocar un texto representativo',
    foto: '/foto_3.jpg',
    invertido: false
  },
  {
    nombre: 'Cristian Castro',
    descripcion: 'colocar un texto representativo',
    foto: '/foto_4.jpg',
    invertido: true
  }
];

function App() {
  const [showSecond, setShowSecond] = useState(false);

  const videoSectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: videoSectionRef,
    offset: ['start end', 'center center']
  });

  const videoScale = useTransform(
    scrollYProgress,
    [0, 1],
    [0.65, 1]
  );

  useEffect(() => {
    const timer = setTimeout(() => setShowSecond(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      {/* PRIMERA SECCION - PRESENTACION */}

      <section className="portfolio">

  <Particles
    particleCount={180}
    connectionDistance={115}
    speed={0.35}
  />
        <LogoSection />
        <div className="title-top">
          <BlurText
            text="De la nada"
            delay={120}
            animateBy="words"
            direction="top"
            stepDuration={0.5}
            blur={10}
            trigger="load"
          />
        </div>

        <div className="title-bottom">
          {showSecond && (
            <BlurText
              text="Podés hacer todo"
              delay={120}
              animateBy="words"
              direction="top"
              stepDuration={0.5}
              blur={10}
              trigger="load"
            />
          )}
        </div>
      </section>

      {/* SEGUNDA SECCION - INTEGRANTES */}

      <section className="team">
        <h2>Nuestro equipo</h2>

        <div className="team-grid">
          {integrantes.map((integrante, index) => (
            <article
              className={`member ${
                integrante.invertido ? 'reverse' : ''
              }`}
              key={index}
            >
              <img
                src={integrante.foto}
                alt={`Foto de ${integrante.nombre}`}
              />

              <div className="member-info">
                <h3>{integrante.nombre}</h3>
                <p>{integrante.descripcion}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TERCERA SECCION - DEMOREEL */}

      <section className="demoreel" ref={videoSectionRef}>
        <motion.div
          className="demoreel-container"
          style={{ scale: videoScale }}
        >
          <video
            className="demoreel-video"
            controls
            preload="metadata"
            playsInline
          >
            <source src="/demoreel.mp4" type="video/mp4" />
            Tu navegador no admite la reproducción de videos.
          </video>
        </motion.div>
      </section>
      
      {/* CUARTA SECCION - CARRUSEL DE REELS */}

<ReelCarousel />

      {/* QUINTA SECCION - PROYECTOS WEB */}

<WebProjects />

      {/* SEXTA SECCION - DISEÑOS Y MOCKUPS */}

<DesignGallery />

      {/* SEPTIMA SECCION - IDENTIDAD VISUAL */}

<AccordionGallery />

      {/* OCTAVA SECCION - MODELOS 3D */}

<ModelGallery />

      {/* NOVENA SECCION - CAMPAÑAS */}
      
<CampaignSection />

      {/* DECIMA SECCION - VIDEO CASO HOCICOS CONTENTOS */}

<section className="demoreel" ref={videoSectionRef}>

  <motion.div
    className="demoreel-container"
    style={{ scale: videoScale }}
  >

    <div className="demoreel-video-wrapper">

      <iframe
        className="demoreel-youtube"
        src="https://www.youtube.com/embed/b3rNUhDqciM"
        title="Video de Portfolio Fénix"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />

    </div>

  </motion.div>

</section>

      {/* UNDECIMA SECCION - PARRAFO */}

  <ParagraphSection />

      {/* DUODECIMA SECCION - RUEDA DE ADOPCIONES */}

<OptionWheel />

      {/* TRIGECIMA SECCION - ESPIRAL DE STICKERS */}

  {/*<InfiniteSpiral />*/}

      {/* TRIGECIMA SECCION - PUBLICACIONES REFUGIO */}

  <PublicationCarousel />

      {/* CUATRIGECIMA SECCION - CIERRE CAMPAÑA */}

      <CenterParagraph />

      {/* ULTIMA SECCION - CIERRE PORTFOLIO */}

            <section className="portfolio">

        <div className="title-top">
          <BlurText
            text="De la nada"
            delay={120}
            animateBy="words"
            direction="top"
            stepDuration={0.5}
            blur={10}
            trigger="load"
          />
        </div>

        <div className="title-bottom">
          {showSecond && (
            <BlurText
              text="Podés hacer todo"
              delay={120}
              animateBy="words"
              direction="top"
              stepDuration={0.5}
              blur={10}
              trigger="load"
            />
          )}
        </div>
      </section>
      
    </main>
  );
}

export default App;
