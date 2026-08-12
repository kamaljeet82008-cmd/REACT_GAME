import { createContext,useState } from "react";
export const GameContext = createContext();
function GameProvider({ children }) {
  const [playerName1, setPlayerName1] = useState("");
  const [playerName2, setPlayerName2] = useState("");
  const [category, setCategory] = useState("");
  const [scores, setScores] = useState({
    player1: 0,
    player2: 0,
  });
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [gameFinished, setGameFinished] = useState(false);
  function setGameSetup(player1, player2, selectedCategory) {
    setPlayerName1(player1);
    setPlayerName2(player2);
    setCategory(selectedCategory);
    setGameFinished(false);
  }
  function updateScore(player, points) { setScores((prevScores) => ({ ...prevScores,[player]: prevScores[player] + points,})); }
  function resetGame() {
    setPlayerName1("");
    setPlayerName2("");
    setCategory("");
    setScores({
      player1: 0,
      player2: 0,
    });
    setCurrentPlayer(1);
    setGameFinished(false);
  }

  return (
    <GameContext.Provider
      value={{
        playerName1,
        playerName2,
        category,
        scores,
        currentPlayer,
        gameFinished,
        setGameFinished,
        setGameSetup,
        updateScore,
        resetGame,
      }}
    >
     {children}
    </GameContext.Provider>
  );
  
}
 export default GameProvider;
