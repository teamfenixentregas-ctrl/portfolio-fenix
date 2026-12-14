import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform
} from 'motion/react';

import './CampaignSection.css';

export default function CampaignSection() {
  const sectionRef = useRef(null);

  // Detectamos el avance del scroll dentro de la sección
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  });

  // Expansión de la imagen
  const imageWidth = useTransform(
    scrollYProgress,
    [0, 0.8],
    ['240px', '100vw']
  );

  const imageHeight = useTransform(
    scrollYProgress,
    [0, 0.8],
    ['135px', '100vh']
  );

  const imageRadius = useTransform(
    scrollYProgress,
    [0, 0.8],
    ['12px', '0px']
  );

  // Transición entre títulos
  const firstTitleOpacity = useTransform(
    scrollYProgress,
    [0.65, 0.85],
    [1, 0]
  );

  const secondTitleOpacity = useTransform(
    scrollYProgress,
    [0.65, 0.85],
    [0, 1]
  );

  return (
    <section
      className="campaign-section"
      ref={sectionRef}
    >
      <div className="campaign-stage">

        <motion.h2
          className="campaign-title"
          style={{ opacity: firstTitleOpacity }}
        >
          Campaña
        </motion.h2>

        <motion.div
          className="campaign-image-container"
          style={{
            width: imageWidth,
            height: imageHeight,
            borderRadius: imageRadius
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}hc_banner.jpg`}
            alt="Campaña Hocicos Contentos"
            className="campaign-image"
          />
        </motion.div>

        <motion.h2
          className="campaign-title campaign-second-title"
          style={{ opacity: secondTitleOpacity }}
        >
          Hocicos contentos
        </motion.h2>

      </div>
    </section>
  );
}
