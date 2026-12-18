import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './VideoCarousel.css';

const videos = [
  { titulo: 'Video 1', id: 'b3rNUhDqciM' },
  { titulo: 'Video 2', id: 'b3rNUhDqciM' },
  { titulo: 'Video 3', id: 'b3rNUhDqciM' },
  { titulo: 'Video 4', id: 'b3rNUhDqciM' }
];

function VideoCarousel() {
  const [actual, setActual] = useState(0);

  const anterior = () => {
    setActual((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const siguiente = () => {
    setActual((prev) => (prev + 1) % videos.length);
  };

  return (
    <section className="video-carousel">

      <div className="video-carousel-content">

        <AnimatePresence mode="wait">
          <motion.div
            key={actual}
            className="video-carousel-slide"
            initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -25, filter: 'blur(8px)' }}
            transition={{ duration: 0.45 }}
          >

            <h2>{videos[actual].titulo}</h2>

            <div className="video-carousel-wrapper">
              <iframe
                key={videos[actual].id}
                src={`https://www.youtube.com/embed/${videos[actual].id}`}
                title={videos[actual].titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

          </motion.div>
        </AnimatePresence>

        <div className="video-carousel-controls">

          <button onClick={anterior} aria-label="Video anterior">
            &#8592;
          </button>

          <div className="video-carousel-indicators">
            {videos.map((video, index) => (
              <button
                key={index}
                className={actual === index ? 'active' : ''}
                onClick={() => setActual(index)}
                aria-label={`Ir a ${video.titulo}`}
              />
            ))}
          </div>

          <button onClick={siguiente} aria-label="Video siguiente">
            &#8594;
          </button>

        </div>

        <p className="video-carousel-counter">
          {String(actual + 1).padStart(2, '0')} / 04
        </p>

      </div>

    </section>
  );
}

export default VideoCarousel;
