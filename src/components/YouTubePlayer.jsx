import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import './YouTubePlayer.css';

function YouTubePlayer({ videoId }) {
  const playerRef = useRef(null);
  const containerRef = useRef(null);
  const playerInstance = useRef(null);
  const hideTimer = useRef(null);

  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(100);
  const [showControls, setShowControls] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center']
  });

  const videoScale = useTransform(
    scrollYProgress,
    [0, 1],
    [0.65, 1]
  );

  const showControlsTemporarily = () => {
    setShowControls(true);

    clearTimeout(hideTimer.current);

    hideTimer.current = setTimeout(() => {
      setShowControls(false);
    }, 1000);
  };

  useEffect(() => {
    let cancelled = false;

    const createPlayer = () => {
      if (cancelled || !window.YT || !window.YT.Player) return;
      if (playerInstance.current) return;

      playerInstance.current = new window.YT.Player(playerRef.current, {
        videoId,
        width: '100%',
        height: '100%',
        playerVars: {
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            event.target.setVolume(100);
            setReady(true);
          },

          onStateChange: (event) => {
            if (cancelled) return;
            setPlaying(event.data === window.YT.PlayerState.PLAYING);
          }
        }
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const previousCallback = window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        previousCallback?.();
        createPlayer();
      };

      if (!document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      )) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      clearTimeout(hideTimer.current);

      if (playerInstance.current) {
        playerInstance.current.destroy();
        playerInstance.current = null;
      }
    };
  }, [videoId]);

  const togglePlay = () => {
    if (!playerInstance.current) return;

    if (playing) {
      playerInstance.current.pauseVideo();
    } else {
      playerInstance.current.playVideo();
    }

    showControlsTemporarily();
  };

  const toggleMute = () => {
    if (!playerInstance.current) return;

    if (muted) {
      playerInstance.current.unMute();
      playerInstance.current.setVolume(volume);
      setMuted(false);
    } else {
      playerInstance.current.mute();
      setMuted(true);
    }

    showControlsTemporarily();
  };

  const changeVolume = (event) => {
    const value = Number(event.target.value);

    setVolume(value);

    if (playerInstance.current) {
      playerInstance.current.setVolume(value);

      if (value === 0) {
        playerInstance.current.mute();
        setMuted(true);
      } else {
        playerInstance.current.unMute();
        setMuted(false);
      }
    }

    showControlsTemporarily();
  };

  const toggleFullscreen = () => {
    const wrapper = containerRef.current;

    if (!document.fullscreenElement) {
      wrapper?.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }

    showControlsTemporarily();
  };

  return (
    <section className="demoreel">

      <motion.div
        className="demoreel-container"
        style={{ scale: videoScale }}
      >

        <div
          className="youtube-player-wrapper"
          ref={containerRef}
          onMouseMove={showControlsTemporarily}
          onMouseLeave={() => {
            clearTimeout(hideTimer.current);
            setShowControls(false);
          }}
          onTouchStart={showControlsTemporarily}
        >

          <div
            ref={playerRef}
            className="youtube-player-frame"
          />

          <div
            className={`youtube-player-overlay ${
              showControls ? 'controls-visible' : ''
            }`}
          >

            <div className="youtube-controls">

              <button
                className="youtube-control-button"
                onClick={togglePlay}
                disabled={!ready}
                aria-label={playing ? 'Pausar' : 'Reproducir'}
              >
                {playing ? 'Ⅱ' : '▶'}
              </button>

              <div className="youtube-volume">

                <button
                  className="youtube-control-button"
                  onClick={toggleMute}
                  disabled={!ready}
                  aria-label="Silenciar o activar sonido"
                >
                  {muted || volume === 0 ? '×' : '♪'}
                </button>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={muted ? 0 : volume}
                  onChange={changeVolume}
                  disabled={!ready}
                  aria-label="Volumen"
                />

              </div>

              <button
                className="youtube-control-button"
                onClick={toggleFullscreen}
                aria-label="Pantalla completa"
              >
                ⛶
              </button>

            </div>

          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default YouTubePlayer;
