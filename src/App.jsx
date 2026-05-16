import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  //Game Logic
  const handleWinner = (board) => {
    const winnerLogic = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 4, 8],
      [2, 4, 6],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
    ];

    for (let pattern of winnerLogic) {
      const [a, b, c] = pattern;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const winner = handleWinner(board);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];

    newBoard[index] = xIsNext ? "X" : "O";

    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  const detectDraw = (board) => {
    return board.every((box) => box !== null) && !winner;
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  // UI-only: theme (dark mode) state, separate from the game rules.
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("ttt-dark") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("ttt-dark", dark ? "1" : "0");
    } catch {
      // Theme persistence can fail in restricted browser modes.
    }
  }, [dark]);

  const statusText = winner
    ? `${winner} takes the round`
    : detectDraw(board)
      ? "Board locked"
      : `${xIsNext ? "X" : "O"} to move`;

  return (
    <div id="ttt-root" className={dark ? "dark" : "light"}>
      <main className="ttt-shell">
        <section className="game-card" aria-label="Tic Tac Toe game">
          <div className="card-glow" aria-hidden="true" />

          <header className="ttt-header">
            <div>
              <p className="eyebrow">Liquid arena</p>
              <h1 className="title">Tic Tac Toe</h1>
            </div>

            <div className="controls">
              <button
                className="theme-toggle"
                aria-pressed={dark}
                onClick={() => setDark((d) => !d)}
                title="Toggle dark mode"
              >
                <span aria-hidden="true">{dark ? "Moon" : "Sun"}</span>
              </button>
              <button className="reset" onClick={resetGame} title="Reset game">
                <span aria-hidden="true">Reset</span>
              </button>
            </div>
          </header>

          <div className="status-panel">
            <span className="status-chip">{winner ? "Winner" : "Status"}</span>
            <p className="status">{statusText}</p>
          </div>

          <div className="board-wrap">
            <div className="board" role="grid" aria-label="Tic Tac Toe board">
              {board.map((val, idx) => (
                <button
                  key={idx}
                  role="gridcell"
                  className={`cell ${val ? "filled" : ""} ${val === "X" ? "x" : val === "O" ? "o" : ""}`}
                  onClick={() => handleClick(idx)}
                  aria-label={`Cell ${idx + 1}`}
                >
                  <span className="liquid" aria-hidden="true" />
                  <span className="cell-inner">{val}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
