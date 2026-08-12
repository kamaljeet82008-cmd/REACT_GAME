import { useContext, useMemo } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { GameContext } from "../context/GameContext";

function Scoreboard() {
  const navigate = useNavigate();

  const {
    playerName1,
    playerName2,
    scores,
    resetGame,
  } = useContext(GameContext);

  const winner = useMemo(() => {
    if (scores.player1 > scores.player2) {
      return playerName1;
    }

    if (scores.player2 > scores.player1) {
      return playerName2;
    }

    return "It's a Tie!";
  }, [scores, playerName1, playerName2]);

  if (!playerName1 || !playerName2) {
    return <Navigate to="/setup" replace />;
  }

  function handlePlayAgain() {
    resetGame();
    navigate("/setup");
  }

  function handleHome() {
    resetGame();
    navigate("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-100 via-purple-100 to-indigo-100 p-4">

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-6">

        <h1 className="text-3xl font-bold text-center text-purple-700 mb-5">
          Game Over 🎉
        </h1>

        <div className="bg-purple-100 rounded-xl p-4 mb-5 text-center">

          <h2 className="text-lg font-semibold text-purple-600">
            Winner
          </h2>

          <p className="text-2xl font-bold text-purple-800 mt-1">
            {winner}
          </p>

        </div>

        <div className="space-y-3 mb-5">

          <div className="flex items-center justify-between bg-blue-100 p-3.5 rounded-xl">

            <span className="font-semibold text-gray-800">
              {playerName1}
            </span>

            <span className="font-bold text-blue-700">
              {scores.player1} Points
            </span>

          </div>

          <div className="flex items-center justify-between bg-green-100 p-3.5 rounded-xl">

            <span className="font-semibold text-gray-800">
              {playerName2}
            </span>

            <span className="font-bold text-green-700">
              {scores.player2} Points
            </span>

          </div>

        </div>

        <div className="flex gap-3">

          <button
            onClick={handlePlayAgain}
            className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition"
          >
            Play Again
          </button>

          <button
            onClick={handleHome}
            className="flex-1 bg-gray-600 text-white py-3 rounded-xl font-semibold hover:bg-gray-700 transition"
          >
            Home
          </button>

        </div>

      </div>
    </div>
  );
}

export default Scoreboard;