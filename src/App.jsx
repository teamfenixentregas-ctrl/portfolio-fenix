import BlurText from './components/BlurText';
import './App.css';

function App() {
  return (
    <main className="portfolio">

      <BlurText
        text="Bienvenido a Portfolio Fénix"
        delay={120}
        animateBy="words"
        direction="top"
        threshold={0.1}
        stepDuration={0.5}
        blur={10}
      />

      <p className="subtitle">
        de la nada, podes hacer todo.
      </p>

    </main>
  );
}

export default App;
