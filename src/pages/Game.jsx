import { useEffect, useContext, useMemo, useReducer } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { GameContext } from "../context/GameContext";
import gameReducer, { initialState } from "../reducers/gameReducer";
import useFetchQuestions from "../hooks/useFetchQuestions";
import AnswerOption from "../components/AnswerOption";
import ScoreDisplay from "../components/ScoreDisplay";
import TurnIndicator from "../components/TurnIndicator";

function Game() {
  const navigate = useNavigate();

  const {
    playerName1,
    playerName2,
    category,
    scores,
    updateScore,
  } = useContext(GameContext);

  const [state, dispatch] = useReducer(gameReducer, initialState);

  const { questions } = useFetchQuestions(category);

  const currentQuestion = questions[state.currentQuestionIndex];

  useEffect(() => {
    if (questions.length > 0 && !currentQuestion) {
      navigate("/scoreboard");
    }
  }, [questions, currentQuestion, navigate]);

  const options = useMemo(() => {
    if (!currentQuestion) return [];

    return [
      ...currentQuestion.incorrectAnswers,
      currentQuestion.correctAnswer,
    ].sort(() => Math.random() - 0.5);
  }, [currentQuestion]);

  if (!playerName1 || !playerName2 || !category) {
    return <Navigate to="/setup" replace />;
  }

  if (questions.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-violet-100 via-purple-100 to-indigo-100">
        <h1 className="text-2xl font-bold text-purple-700">
          Loading Questions...
        </h1>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  function handleAnswer(answer) {
    if (answer === currentQuestion.correctAnswer) {
      const points = {
        easy: 10,
        medium: 15,
        hard: 20,
      };

      updateScore(
        state.currentPlayer === 1 ? "player1" : "player2",
        points[currentQuestion.difficulty]
      );
    }

    dispatch({
      type: "SUBMIT_ANSWER",
    });
  }

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-violet-100 via-purple-100 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-6">

        <h1 className="text-3xl font-bold text-center text-purple-700 mb-4">
          Trivia Battle
        </h1>

        <ScoreDisplay
          playerName1={playerName1}
          playerName2={playerName2}
          scores={scores}
        />

        <TurnIndicator
          currentPlayer={state.currentPlayer}
          playerName1={playerName1}
          playerName2={playerName2}
        />

        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-gray-600">
            Question {state.currentQuestionIndex + 1} / 6
          </span>

          <span
            className={`px-4 py-1 rounded-full text-sm font-bold ${
              currentQuestion.difficulty === "easy"
                ? "bg-green-100 text-green-700"
                : currentQuestion.difficulty === "medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {currentQuestion.difficulty.toUpperCase()}
          </span>
        </div>

        <div className="text-center mb-3">
          <span className="text-purple-700 font-bold">
            {currentQuestion.difficulty === "easy"
              ? "10 Points"
              : currentQuestion.difficulty === "medium"
              ? "15 Points"
              : "20 Points"}
          </span>
        </div>

        <div className="bg-purple-50 p-4 rounded-xl mb-5">
          <p className="text-lg font-medium">
            {currentQuestion.question.text}
          </p>
        </div>

        <div className="grid gap-3">
          {options.map((option) => (
            <AnswerOption
              key={option}
              text={option}
              onClick={() => handleAnswer(option)}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default Game;