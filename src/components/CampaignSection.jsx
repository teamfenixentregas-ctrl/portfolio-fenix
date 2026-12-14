import { useEffect, useRef } from 'react';
import './CampaignSection.css';

export default function CampaignSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const title = titleRef.current;

    if (!section || !image || !title) return;

    let frame;

    const updateAnimation = () => {
      const rect = section.getBoundingClientRect();
      const distance = section.offsetHeight - window.innerHeight;

      const progress = Math.max(
        0,
        Math.min(1, -rect.top / distance)
      );

      const expand = Math.min(progress / 0.65, 1);

      const width = 280 + (window.innerWidth - 280) * expand;
      const height = 158 + (window.innerHeight - 158) * expand;

      image.style.width = `${width}px`;
      image.style.height = `${height}px`;
      image.style.borderRadius = `${18 * (1 - expand)}px`;

      title.style.opacity = Math.max(
        0,
        Math.min(1, (progress - 0.45) / 0.2)
      );
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateAnimation);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    updateAnimation();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="campaign-section">
      <div className="campaign-stage">

        <div className="campaign-intro">
          <p>INICIATIVAS QUE IMPORTAN</p>
          <h2>CAMPAÑAS</h2>
        </div>

        <div
          ref={imageRef}
          className="campaign-image-container"
        >
          <img
            src="/hc_banner.jpg"
            alt="Colaboración con Hocicos Contentos"
            className="campaign-image"
          />

          <div className="campaign-image-overlay" />

          <div
            ref={titleRef}
            className="campaign-shelter"
          >
            <p>JUNTOS PODEMOS HACER LA DIFERENCIA</p>
            <h2>HOCICOS CONTENTOS</h2>
            <span>Una colaboración para cambiar vidas.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
