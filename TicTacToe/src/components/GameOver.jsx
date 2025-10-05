const GameOver = ({ winner, isMatchDraw, restart }) => {
  return (
    <div id="game-over">
      <h2>Game Over!</h2>
      <p>{isMatchDraw ? "Match Drawed" : `${winner} Won`}</p>
      <button onClick={restart}>Restart</button>
    </div>
  );
};

export default GameOver;
