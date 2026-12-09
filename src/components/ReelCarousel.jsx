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
  const [offset, setOffset] = useState(0);

  const carouselRef = useRef(null);
  const modalVideoRef = useRef(null);

  const maxIndex = reels.length - 3;

  const moveCarousel = (direction) => {
    const nextIndex = Math.max(
      0,
      Math.min(maxIndex, currentIndex + direction)
    );

    if (nextIndex === currentIndex) return;

    const carousel = carouselRef.current;

    if (!carousel) return;

    const firstCard = carousel.firstElementChild;

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;

    const styles = window.getComputedStyle(carousel);
    const gap = parseFloat(styles.columnGap) || 0;

    const newOffset = nextIndex * (cardWidth + gap);

    setCurrentIndex(nextIndex);
    setOffset(newOffset);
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
            style={{
              transform: `translateX(-${offset}px)`
            }}
          >

            {reels.map(reel => (
              <article
                className={`reel-card ${reel.orientation}`}
                key={reel.id}
              >

                <button
                  className="reel-media"
                  onClick={() => openExpanded(reel)}
                  aria-label="Ver video"
                >

                  <img
                    className="reel-poster"
                    src={reel.poster}
                    alt="Miniatura del proyecto"
                    loading="lazy"
                  />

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
