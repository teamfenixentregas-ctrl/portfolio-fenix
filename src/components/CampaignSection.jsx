
import { useCallback, useEffect, useRef } from 'react';
import './CampaignSection.css';

const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 0.000001), 0, 1);
  return t * t * (3 - 2 * t);
};

function CampaignSection() {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const mediaRef = useRef(null);
  const titleRef = useRef(null);
  const overlayRef = useRef(null);
  const scrimRef = useRef(null);
  const hintRef = useRef(null);

  const applyProgress = useCallback((p) => {
    const frame = frameRef.current;
    const media = mediaRef.current;

    if (!frame || !media) return;

    const progress = smoothstep(0, 1, p);

    const startWidth = 42;
    const startHeight = 58;
    const startRadius = 24;
    const endRadius = 0;
    const mediaZoom = 1.35;

    const width = startWidth + (100 - startWidth) * progress;
    const height = startHeight + (100 - startHeight) * progress;

    const x = Math.max(0, (100 - width) / 2);
    const y = Math.max(0, (100 - height) / 2);

    const radius = startRadius + (endRadius - startRadius) * progress;

    frame.style.clipPath =
      `inset(${y}% ${x}% ${y}% ${x}% round ${radius}px)`;

    media.style.transform =
      `scale(${mediaZoom + (1 - mediaZoom) * progress})`;

    if (scrimRef.current) {
      scrimRef.current.style.opacity = `${0.45 * progress}`;
    }

    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, p);

      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform =
        `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, p);

      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform =
        `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (overlayRef.current) {
      const inn = smoothstep(0.68, 1, p);

      overlayRef.current.style.opacity = `${inn}`;
      overlayRef.current.style.transform =
        `translate3d(0, ${18 * (1 - inn)}px, 0)`;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;

    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let raf = 0;
    let current = 0;
    let target = 0;
    let stageHeight = 0;
    let running = false;

    const measure = () => {
      stageHeight = window.innerHeight;

      if (stageHeight <= 0) return;

      stage.style.height = `${stageHeight}px`;

      track.style.height = `${stageHeight * 2.55}px`;

      const width = root.clientWidth || stageHeight;

      stage.style.setProperty(
        '--se-title-size',
        `${clamp(width * 0.075, 20, 84)}px`
      );
    };

    const readProgress = () => {
      const span = stageHeight * 1.2;
      const top = track.getBoundingClientRect().top;

      return clamp(-top / span, 0, 1);
    };

    const tick = () => {
      const k = 1 - Math.exp(-1 / (60 * 0.1));

      current += (target - current) * k;

      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }

      applyProgress(current);

      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;

      running = true;

      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();

      if (reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }

      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    measure();

    target = readProgress();
    current = target;

    applyProgress(current);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);

      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      resizeObserver.disconnect();
    };
  }, [applyProgress]);

  return (
    <section className="campaign-section" ref={rootRef}>
      <div className="scroll-expand__track" ref={trackRef}>
        <div className="scroll-expand__stage" ref={stageRef}>

          <div className="scroll-expand__frame" ref={frameRef}>

            <img
              ref={mediaRef}
              className="scroll-expand__media"
              src={`${import.meta.env.BASE_URL}hc_banner.jpg`}
              alt="Campaña Hocicos Contentos"
              draggable={false}
            />

            <div
              className="scroll-expand__scrim"
              ref={scrimRef}
            />

            <div
              className="scroll-expand__overlay"
              ref={overlayRef}
            >
              <h2>HOCICOS CONTENTOS</h2>
            </div>

          </div>

          <h2
            className="scroll-expand__title"
            ref={titleRef}
          >
            CAMPAÑA
          </h2>

          <p
            className="scroll-expand__hint"
            ref={hintRef}
          >
            DESLIZÁ PARA DESCUBRIR
          </p>

        </div>
      </div>
    </section>
  );
}

export default CampaignSection;
