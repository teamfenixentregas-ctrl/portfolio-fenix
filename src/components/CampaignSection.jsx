import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform
} from 'motion/react';

import './CampaignSection.css';

export default function CampaignSection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  });

  // La imagen comienza pequeña y se expande
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.8],
    [0.25, 1]
  );

  const imageRadius = useTransform(
    scrollYProgress,
    [0, 0.8],
    [12, 0]
  );

  // Títulos
  const firstTitleOpacity = useTransform(
    scrollYProgress,
    [0.55, 0.75],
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
            scale: imageScale,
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
