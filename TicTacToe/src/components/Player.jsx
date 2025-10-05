import { useState } from "react";

const Player = ({ name, symbol, activePlayer, setPlayerDetails }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [person, setPerson] = useState({
    name: name,
    symbol: symbol,
  });

  const handleButtonClick = () => {
    setIsEditing((prev) => !prev);
    setPlayerDetails(person.name, person.symbol);
  };

  const handlePlayerInput = (event) => {
    setPerson((person) => ({ ...person, name: event.target.value }));
  };

  let playerName = <span className="player-name">{person.name}</span>;
  let buttonCaption = "Edit";

  if (isEditing) {
    playerName = (
      <input
        type="text"
        label="name"
        placeholder="Name"
        value={person.name}
        required
        onChange={handlePlayerInput}
      />
    );
    buttonCaption = "Save";
  }

  return (
    <li className={activePlayer ? "active" : undefined}>
      <span className="player">
        {playerName}
        <span className="player-symbol">{person.symbol}</span>
      </span>
      <button onClick={handleButtonClick}>{buttonCaption}</button>
    </li>
  );
};
export default Player;
