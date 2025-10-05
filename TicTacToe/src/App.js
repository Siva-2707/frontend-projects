import { useState } from "react";
import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
import { WINNING_COMBINATIONS } from "./winning-combinations.js";
import GameOver from "./components/GameOver";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

let winner = null;
let isMatchDraw = false;

function returnWinner(gameBoard, playerDetails) {
  let hasWinner = false;
  let winnerSymbol = "";
  WINNING_COMBINATIONS.forEach((combination) => {
    const firsBox = gameBoard[combination[0].row][combination[0].column];
    const secondBox = gameBoard[combination[1].row][combination[1].column];
    const thirdBox = gameBoard[combination[2].row][combination[2].column];
    if (firsBox != null && firsBox == secondBox && secondBox == thirdBox) {
      hasWinner = true;
      winnerSymbol = firsBox;
    }
  });

  return hasWinner ? playerDetails[winnerSymbol] : null;
}

function populateGameBoard(gameTurns) {
  gameBoard = [...initialGameBoard.map((sub) => [...sub])];
  gameTurns.forEach((turn) => {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = turn.player;
  });
}

function deriveActivePlayer(gameTurns) {
  let currentPlayer = "X";
  if (gameTurns.length > 0 && gameTurns[0].player == "X") currentPlayer = "O";
  return currentPlayer;
}

function getPlayerNameFromSymbol(playerDetails, symbol) {
  return playerDetails[symbol];
}
function App() {
  const initialPlayer = "X";
  const [gameTurns, setGameTurns] = useState([]);
  const [playerDetails, setPlayerDetails] = useState({
    X: "Player 1",
    O: "Player 2",
  });
  let activePlayer = deriveActivePlayer(gameTurns);

  const handleSquareClick = (row, col) => {
    setGameTurns((prevGameTurns) => {
      activePlayer = deriveActivePlayer(prevGameTurns);

      const updatedTurns = [
        { square: { row: row, col: col }, player: activePlayer },
        ...prevGameTurns,
      ];
      return updatedTurns;
    });
  };

  const handleRestart = () => {
    setGameTurns([]);
  };

  const handlePlayerDetailsChange = (newName, symbol) => {
    setPlayerDetails((prev) => ({
      ...prev,
      [symbol]: newName,
    }));
  };

  populateGameBoard(gameTurns);
  winner = returnWinner(gameBoard, playerDetails);
  isMatchDraw = !winner && gameTurns.length == 9;

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            name={playerDetails["X"]}
            symbol="X"
            activePlayer={activePlayer == "X" ? true : false}
            setPlayerDetails={handlePlayerDetailsChange}
          />
          <Player
            name={playerDetails["O"]}
            symbol="O"
            activePlayer={activePlayer == "O" ? true : false}
            setPlayerDetails={handlePlayerDetailsChange}
          />
        </ol>
        {winner || isMatchDraw ? (
          <GameOver
            winner={winner}
            isMatchDraw={isMatchDraw}
            restart={handleRestart}
          />
        ) : null}
        <GameBoard onSquareClick={handleSquareClick} board={gameBoard} />
      </div>
      <Log turns={gameTurns} />
    </main>
  );
}

export default App;
