import { useState } from 'react';
import './App.css';

function App() {
  const [clicks, setClicks] = useState(0);

  return (
    <main className="app">
      <section className="clicker" aria-labelledby="clicker-title">
        <p className="eyebrow">RED CIRCLE CLICKER</p>
        <h1 id="clicker-title">
          <span>{clicks}</span> {clicks === 1 ? 'click' : 'clicks'}
        </h1>
        <button
          className="circle"
          type="button"
          aria-label="Add one click"
          onClick={() => setClicks((current) => current + 1)}
        >
          <span>CLICK</span>
        </button>
        <p className="hint">Tap the circle to add to your score</p>
      </section>
    </main>
  );
}

export default App;
