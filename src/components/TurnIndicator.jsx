import React from "react";
function TurnIndicator({
  currentPlayer,
  playerName1,
  playerName2,
}) {
  return (
    <div className="bg-purple-100 p-4 rounded-xl text-center mb-6">
      <h2 className="text-xl font-semibold text-purple-700">
        Current Turn
      </h2>

      <p className="text-lg font-bold mt-2">
        {currentPlayer === 1 ? playerName1 : playerName2}
      </p>
    </div>
  );
}

export default React.memo(TurnIndicator);