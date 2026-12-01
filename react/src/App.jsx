import { useState } from 'react';

const pipLayouts = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[28, 28], [50, 50], [72, 72]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
  6: [[28, 25], [72, 25], [28, 50], [72, 50], [28, 75], [72, 75]],
};

function Die({ value, label }) {
  return (
    <div className="die-wrap">
      <span className="player-label">{label}</span>
      <svg className="die" viewBox="0 0 100 100" role="img" aria-label={`${label} rolled ${value}`}>
        <rect x="2" y="2" width="96" height="96" rx="25" className="die-face" />
        {pipLayouts[value].map(([cx, cy], index) => (
          <circle key={index} cx={cx} cy={cy} r="7" className="die-pip" />
        ))}
      </svg>
    </div>
  );
}

function ScoreCard({ label, score, active }) {
  return (
    <div className={`score-card${active ? ' score-card-active' : ''}`}>
      <span>{label}</span>
      <strong>{score}</strong>
      <small>wins</small>
    </div>
  );
}

function App() {
  const [dice, setDice] = useState([3, 4]);
  const [scores, setScores] = useState([0, 0]);
  const [round, setRound] = useState(0);
  const [message, setMessage] = useState('Ready to roll?');
  const [winner, setWinner] = useState(null);

  function rollDice() {
    const nextDice = [
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
    ];

    setDice(nextDice);
    setRound((currentRound) => currentRound + 1);

    if (nextDice[0] === nextDice[1]) {
      setMessage("It's a draw!");
      setWinner(null);
      return;
    }

    const winningPlayer = nextDice[0] > nextDice[1] ? 0 : 1;
    const winningLabel = `Player ${winningPlayer + 1}`;
    setScores((currentScores) =>
      currentScores.map((score, index) => (index === winningPlayer ? score + 1 : score)),
    );
    setWinner(winningPlayer);
    setMessage(`${winningLabel} wins this round!`);
  }

  function resetGame() {
    setDice([3, 4]);
    setScores([0, 0]);
    setRound(0);
    setWinner(null);
    setMessage('Ready to roll?');
  }

  return (
    <main className="page-shell">
      <section className="game-card" aria-labelledby="game-title">
        <header className="game-header">
          <span className="eyebrow"><span className="status-dot" /> A LITTLE FRIENDLY COMPETITION</span>
          <h1 id="game-title">Roll <span>Call</span></h1>
          <p className="subtitle">Two players. One roll. Let the dice decide.</p>
        </header>

        <div className="round-line">
          <span>ROUND</span>
          <strong>{String(round).padStart(2, '0')}</strong>
        </div>

        <div className="dice-row">
          <Die value={dice[0]} label="PLAYER ONE" />
          <span className="versus">VS</span>
          <Die value={dice[1]} label="PLAYER TWO" />
        </div>

        <p className="result" aria-live="polite">{message}</p>

        <button className="roll-button" type="button" onClick={rollDice}>
          <span aria-hidden="true">↻</span> Roll the dice
        </button>

        <div className="scoreboard" aria-label="Match score">
          <ScoreCard label="PLAYER ONE" score={scores[0]} active={winner === 0} />
          <div className="score-divider" aria-hidden="true" />
          <ScoreCard label="PLAYER TWO" score={scores[1]} active={winner === 1} />
        </div>

        <button className="reset-button" type="button" onClick={resetGame}>
          Start a new match
        </button>
      </section>
      <footer className="page-footer">Made for good company <span aria-hidden="true">✦</span></footer>
    </main>
  );
}

export default App;
