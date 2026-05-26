import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import {
  changeGuessColor,
  selectGuess,
  selectSolution,
  start,
} from "./state/masterMindSlice";

const NUMBERS = [0, 1, 2, 3];

function App() {
  const numberToColor = (num: number | null) => {
    switch (num) {
      case 0:
        return "red";
      case 1:
        return "blue";
      case 2:
        return "green";
      case 3:
        return "purple";
      case 4:
        return "orange";
      case 5:
        return "yellow";
      default:
        return "empty";
    }
  };

  // useDispatch
  // useSelector
  const dispatch = useDispatch();
  const solution = useSelector(selectSolution);
  const currentGuess = useSelector(selectGuess);
  console.log(solution);

  return (
    <>
      <div className="game-container">
        <h1>Mastermind</h1>

        <div className="game-area">
          <div className="secret-code">
            <h2>Titkos kód</h2>
            <div className="code-pegs">
              <div className="peg empty"></div>
              <div className="peg empty"></div>
              <div className="peg empty"></div>
              <div className="peg empty"></div>
            </div>
          </div>

          <div className="guesses">
            <h2>Tippek</h2>
            <div className="guess-row">
              <div className="guess-pegs">
                <div className="peg empty"></div>
                <div className="peg empty"></div>
                <div className="peg empty"></div>
                <div className="peg empty"></div>
              </div>
              <div className="feedback-pegs">
                <div className="feedback black"></div>
                <div className="feedback white"></div>
                <div className="feedback black"></div>
                <div className="feedback empty-feedback"></div>
              </div>
            </div>
          </div>

          <div className="color-palette">
            <h2>Választható színek</h2>
            <div className="palette-colors">
              <div className="peg red" data-color="red"></div>
              <div className="peg blue" data-color="blue"></div>
              <div className="peg green" data-color="green"></div>
              <div className="peg purple" data-color="purple"></div>
              <div className="peg orange" data-color="orange"></div>
              <div className="peg yellow" data-color="yellow"></div>
            </div>
          </div>

          <div className="current-guess">
            <h2>Aktuális tipp</h2>
            <div className="guess-pegs">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`peg ${numberToColor(currentGuess[i])}`}
                  onClick={() => dispatch(changeGuessColor(i))}
                ></div>
              ))}
            </div>

            <button className="new-game" onClick={() => dispatch(start())}>
              Új játék
            </button>
            <button className="submit-guess">Tipp küldése</button>
          </div>

          <div className="current-guess">
            <h2>Leggyorsabb megoldás: 2</h2>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
