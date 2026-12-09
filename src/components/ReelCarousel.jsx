import { useRef, useState } from 'react';
import './ReelCarousel.css';

const reels = [
  {
    id: 1,
    video: '/reel_h1.mp4',
    poster: '/reel_ph1.jpg',
    orientation: 'horizontal'
  },
  {
    id: 2,
    video: '/reel_v1.mp4',
    poster: '/reel_pv1.jpg',
    orientation: 'vertical'
  },
  {
    id: 3,
    video: '/reel_h2.mp4',
    poster: '/reel_ph2.jpg',
    orientation: 'horizontal'
  },
  {
    id: 4,
    video: '/reel_v2.mp4',
    poster: '/reel_pv2.jpg',
    orientation: 'vertical'
  },
  {
    id: 5,
    video: '/reel_h3.mp4',
    poster: '/reel_ph3.jpg',
    orientation: 'horizontal'
  }
];

function ReelCarousel() {
  const [expanded, setExpanded] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const carouselRef = useRef(null);
  const modalVideoRef = useRef(null);

  const visibleCount = 3;
  const maxIndex = reels.length - visibleCount;

  const moveCarousel = (direction) => {
    const nextIndex = Math.max(
      0,
      Math.min(maxIndex, currentIndex + direction)
    );

    setCurrentIndex(nextIndex);

    if (carouselRef.current) {
      const card = carouselRef.current.firstElementChild;

      if (!card) return;

      const gap = parseFloat(
        getComputedStyle(carouselRef.current).columnGap
      ) || 0;

      const cardWidth = card.getBoundingClientRect().width;

      carouselRef.current.scrollTo({
        left: nextIndex * (cardWidth + gap),
        behavior: 'smooth'
      });
    }
  };

  const openExpanded = (reel) => {
    setExpanded(reel);
  };

  const closeExpanded = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }

    setExpanded(null);
  };

  return (
    <section className="reels-section" id="reels">

      <div className="reels-heading">
        <p>LO QUE HACEMOS</p>
        <h2>Nuestros trabajos</h2>
      </div>

      <div className="reels-wrapper">

        <button
          className="reels-arrow left"
          onClick={() => moveCarousel(-1)}
          disabled={currentIndex === 0}
          aria-label="Videos anteriores"
        >
          ‹
        </button>

        <div className="reels-window">

          <div
            className="reels-carousel"
            ref={carouselRef}
          >

            {reels.map(reel => (
              <article
                className={`reel-card ${reel.orientation}`}
                key={reel.id}
              >

                <button
                  className="reel-media"
                  onClick={() => openExpanded(reel)}
                  aria-label="Abrir video"
                >

                  <img
                    className="reel-poster"
                    src={reel.poster}
                    alt="Miniatura del proyecto"
                    loading="lazy"
                  />

                  <span className="reel-play">
                    ▶
                  </span>

                  <span className="reel-expand">
                    ⛶
                  </span>

                </button>

              </article>
            ))}

          </div>

        </div>

        <button
          className="reels-arrow right"
          onClick={() => moveCarousel(1)}
          disabled={currentIndex === maxIndex}
          aria-label="Videos siguientes"
        >
          ›
        </button>

      </div>

      {expanded && (
        <div
          className="reel-modal"
          onClick={closeExpanded}
        >

          <button
            className="reel-modal-close"
            onClick={closeExpanded}
            aria-label="Cerrar video"
          >
            ×
          </button>

          <video
            key={expanded.id}
            ref={modalVideoRef}
            className={`reel-modal-video ${expanded.orientation}`}
            src={expanded.video}
            poster={expanded.poster}
            controls
            autoPlay
            playsInline
            onClick={event => event.stopPropagation()}
          />

        </div>
      )}

    </section>
  );
}

export default ReelCarousel;
