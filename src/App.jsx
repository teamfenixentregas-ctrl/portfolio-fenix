import { useState, useEffect } from 'react';
import BlurText from './components/BlurText';
import './App.css';

function App() {
  const [showSecond, setShowSecond] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSecond(true);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="portfolio">

      <div className="title-top">
        <BlurText
          text="De la nada"
          delay={120}
          animateBy="words"
          direction="top"
          threshold={0.1}
          stepDuration={0.5}
          blur={10}
          trigger="load"
        />
      </div>

      {showSecond && (
        <div className="title-bottom">
          <BlurText
            text="Podés hacer todo"
            delay={120}
            animateBy="words"
            direction="top"
            threshold={0.1}
            stepDuration={0.5}
            blur={10}
            trigger="load"
          />
        </div>
      )}

    </main>
  );
}

export default App;
