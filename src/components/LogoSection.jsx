import { useEffect, useRef, useState } from 'react';
import './LogoSection.css';

function LogoSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          videoRef.current?.play();
        }
      },
      {
        threshold: 0.5
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [started]);

  return (
    <section className="logo-section" ref={sectionRef}>
      <video
        ref={videoRef}
        className="logo-video"
        muted
        playsInline
        preload="auto"
      >
        <source src="/logo.gif" type="video/quicktime" />
      </video>
    </section>
  );
}

export default LogoSection;
