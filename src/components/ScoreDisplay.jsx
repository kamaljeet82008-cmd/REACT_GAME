import React from "react";

function ScoreDisplay({
  playerName1,
  playerName2,
  scores,
}) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div className="bg-blue-100 px-6 py-3 rounded-xl">
        <h2 className="font-bold">{playerName1}</h2>
        <p>Score: {scores.player1}</p>
      </div>

      <div className="bg-green-100 px-6 py-3 rounded-xl">
        <h2 className="font-bold">{playerName2}</h2>
        <p>Score: {scores.player2}</p>
      </div>
    </div>
  );
}

export default React.memo(ScoreDisplay);