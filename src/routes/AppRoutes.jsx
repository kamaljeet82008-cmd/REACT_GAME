
import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";

import Welcome from "../pages/Welcome";
import Setup from "../pages/Setup";
import Game from "../pages/Game";
import Scoreboard from "../pages/Scoreboard";

import { GameContext } from "../context/GameContext";

function AppRoutes() {
  const { gameFinished } = useContext(GameContext);

  return (
    <Routes>
      <Route path="/" element={<Welcome />} />

      <Route path="/setup" element={<Setup />} />

      <Route
        path="/game"
        element={
          gameFinished ? (
            <Navigate to="/scoreboard" />
          ) : (
            <Game />
          )
        }
      />

      <Route path="/scoreboard" element={<Scoreboard />} />
    </Routes>
  );
}

export default AppRoutes;

