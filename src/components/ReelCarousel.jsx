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
    video: '/reel_pv1.mp4',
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
    video: '/reel_pv2.mp4',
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
  const [playing, setPlaying] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const carouselRef = useRef(null);
  const videoRefs = useRef({});
  const modalVideoRef = useRef(null);

  const moveCarousel = (direction) => {
    if (!carouselRef.current) return;

    carouselRef.current.scrollBy({
      left: direction * 400,
      behavior: 'smooth'
    });
  };

  const playVideo = (reel) => {
    const video = videoRefs.current[reel.id];

    if (!video) return;

    if (playing === reel.id) {
      video.pause();
      return;
    }

    Object.values(videoRefs.current).forEach(v => {
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    });

    setPlaying(reel.id);

    video.play().catch(() => {
      setPlaying(null);
    });
  };

  const openExpanded = (reel) => {
    Object.values(videoRefs.current).forEach(video => {
      if (video) video.pause();
    });

    setPlaying(null);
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
          aria-label="Videos anteriores"
        >
          ‹
        </button>

        <div className="reels-carousel" ref={carouselRef}>

          {reels.map(reel => (
            <article
              className={`reel-card ${reel.orientation}`}
              key={reel.id}
            >

              <div className="reel-media">

                <video
                  ref={element => {
                    videoRefs.current[reel.id] = element;
                  }}
                  className="reel-video"
                  src={reel.video}
                  poster={reel.poster}
                  preload="none"
                  playsInline
                  loop
                  onPlay={() => setPlaying(reel.id)}
                  onPause={() => {
                    setPlaying(current =>
                      current === reel.id ? null : current
                    );
                  }}
                />

                {playing !== reel.id && (
                  <button
                    className="reel-play"
                    onClick={() => playVideo(reel)}
                    aria-label="Reproducir video"
                  >
                    ▶
                  </button>
                )}

                <button
                  className="reel-expand"
                  onClick={() => openExpanded(reel)}
                  aria-label="Ampliar video"
                >
                  ⛶
                </button>

              </div>

            </article>
          ))}

        </div>

        <button
          className="reels-arrow right"
          onClick={() => moveCarousel(1)}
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
            aria-label="Cerrar"
          >
            ×
          </button>

          <video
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
