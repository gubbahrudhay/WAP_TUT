import { useState } from 'react'

function App() {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [score, setScore] = useState({ user: 0, computer: 0 });
  const [rounds, setRounds] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);

  const choices = [
    { id: 'rock', emoji: '🪨', name: 'Rock' },
    { id: 'paper', emoji: '📄', name: 'Paper' },
    { id: 'scissor', emoji: '✂️', name: 'Scissor' }
  ];

  const handleClick = (choiceId) => {
    const userPick = choices.find(c => c.id === choiceId);
    const computerPick = choices[Math.floor(Math.random() * choices.length)];

    setUserChoice(userPick);
    setComputerChoice(computerPick);
    setRounds(prev => prev + 1);

    let roundResult = "";
    if (choiceId === computerPick.id) {
      roundResult = "It's a tie!";
    } else if (
      (choiceId === "rock" && computerPick.id === "scissor") ||
      (choiceId === "paper" && computerPick.id === "rock") ||
      (choiceId === "scissor" && computerPick.id === "paper")
    ) {
      roundResult = "You win!";
      setScore(prev => ({ ...prev, user: prev.user + 1 }));
      setStreak(prev => prev + 1);
    } else {
      roundResult = "Computer wins!";
      setScore(prev => ({ ...prev, computer: prev.computer + 1 }));
      setStreak(0);
    }

    setResult(roundResult);
    setHistory(prev => [{
      user: userPick.emoji,
      computer: computerPick.emoji,
      result: roundResult,
      round: rounds + 1
    }, ...prev].slice(0, 5)); // Keep last 5 moves
  };

  const nextRound = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult("");
  };

  const resetAll = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult("");
    setScore({ user: 0, computer: 0 });
    setRounds(0);
    setStreak(0);
    setHistory([]);
  };

  return (
    <div className="app-light">
      <header className="header">
        <h1>Rock Paper Scissors</h1>
        <button className="reset-all" onClick={resetAll}>Reset Game</button>
      </header>

      <div className="stats-row">
        <div className="stat">
          <span className="label">Score</span>
          <span className="value">{score.user} - {score.computer}</span>
        </div>
        <div className="stat">
          <span className="label">Rounds</span>
          <span className="value">{rounds}</span>
        </div>
        <div className="stat">
          <span className="label">Streak:</span>
          <span className="value">{streak}🔥</span>
        </div>
      </div>

      <main className="content">
        {!userChoice ? (
          <div className="choice-grid">
            {choices.map((choice) => (
              <button
                key={choice.id}
                className="btn-choice"
                onClick={() => handleClick(choice.id)}
              >
                <span className="btn-emoji">{choice.emoji}</span>
                <span className="btn-name">{choice.name}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="result-card">
            <div className="battle">
              <div className="side">
                <p>You</p>
                <div className="choice-box">{userChoice.emoji}</div>
              </div>
              <div className="vs-text">vs</div>
              <div className="side">
                <p>Computer</p>
                <div className="choice-box">{computerChoice.emoji}</div>
              </div>
            </div>

            <h2 className="round-message">{result}</h2>
            <button className="btn-next" onClick={nextRound}>Next Round</button>
          </div>
        )}

        {history.length > 0 && (
          <section className="history-section">
            <h3>Recent Moves</h3>
            <div className="history-list">
              {history.map((item, index) => (
                <div key={index} className="history-item">
                  <span>Round {item.round}:</span>
                  <span>{item.user} vs {item.computer}</span>
                  <span className="history-res">{item.result}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App