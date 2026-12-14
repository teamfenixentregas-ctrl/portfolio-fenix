import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';

import './CampaignSection.css';

export default function CampaignSection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const width = useTransform(
    scrollYProgress,
    [0, 0.65],
    ['280px', '100vw']
  );

  const height = useTransform(
    scrollYProgress,
    [0, 0.65],
    ['158px', '100vh']
  );

  const radius = useTransform(
    scrollYProgress,
    [0, 0.65],
    ['18px', '0px']
  );

  const titleOpacity = useTransform(
    scrollYProgress,
    [0.45, 0.7],
    [0, 1]
  );

  return (
    <section ref={sectionRef} className="campaign-section">
      <div className="campaign-stage">

        <div className="campaign-intro">
          <p>INICIATIVAS QUE IMPORTAN</p>
          <h2>CAMPAÑAS</h2>
        </div>

        <motion.div
          className="campaign-image-container"
          style={{ width, height, borderRadius: radius }}
        >
          <img
            src="/hc_banner.jpg"
            alt="Colaboración con Hocicos Contentos"
            className="campaign-image"
          />

          <div className="campaign-image-overlay" />

          <motion.div
            className="campaign-shelter"
            style={{ opacity: titleOpacity }}
          >
            <p>JUNTOS PODEMOS HACER LA DIFERENCIA</p>
            <h2>HOCICOS CONTENTOS</h2>
            <span>Una colaboración para cambiar vidas.</span>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
