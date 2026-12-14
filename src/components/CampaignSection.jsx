import { useEffect, useRef } from 'react';
import './CampaignSection.css';

export default function CampaignSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const campaignTitleRef = useRef(null);
  const shelterTitleRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const campaignTitle = campaignTitleRef.current;
    const shelterTitle = shelterTitleRef.current;

    if (!section || !image || !campaignTitle || !shelterTitle) return;

    let frame;

    const updateAnimation = () => {
      const rect = section.getBoundingClientRect();
      const distance = section.offsetHeight - window.innerHeight;

      const progress = Math.max(
        0,
        Math.min(1, -rect.top / distance)
      );

      // Expansión progresiva
      const expand = Math.min(progress / 0.85, 1);
      const smooth = expand * expand * (3 - 2 * expand);

      // El contenedor revela la imagen progresivamente
      const width = 240 + (window.innerWidth - 240) * smooth;
      const height = 135 + (window.innerHeight - 135) * smooth;

      image.style.width = `${width}px`;
      image.style.height = `${height}px`;
      image.style.borderRadius = `${14 * (1 - smooth)}px`;

      // Ligero aumento inicial que termina en escala normal
      const scale = 1.12 - (0.12 * smooth);

      const img = image.querySelector('.campaign-image');
      if (img) {
        img.style.transform = `scale(${scale})`;
      }

      // Transición de títulos
      const titleProgress = Math.max(
        0,
        Math.min(1, (progress - 0.55) / 0.2)
      );

      const titleSmooth =
        titleProgress * titleProgress * (3 - 2 * titleProgress);

      campaignTitle.style.opacity = 1 - titleSmooth;
      shelterTitle.style.opacity = titleSmooth;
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
            ref={campaignTitleRef}
            className="campaign-title"
          >
            CAMPAÑAS
          </div>

          <div
            ref={shelterTitleRef}
            className="campaign-title campaign-shelter-title"
          >
            HOCICOS CONTENTOS
          </div>
        </div>
      </div>
    </section>
  );
}
