import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GameContext } from "../context/GameContext";
import CategoryList from "../components/CategoryList";

function Setup() {
  const navigate = useNavigate();

  const { setGameSetup } = useContext(GameContext);

  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");

  function handleStart() {
    if (!player1.trim() || !player2.trim() || !category) {
      alert("Please fill all fields.");
      return;
    }

    setGameSetup(
      player1.trim(),
      player2.trim(),
      category
    );

    navigate("/game");
  }

  function handleBack() {
    navigate("/");
  }

  function handleEnd() {
    navigate("/");
  }

  async function fetchCategories() {
    try {
      const res = await fetch(
        "https://the-trivia-api.com/v2/categories"
      );

      const data = await res.json();

      setCategories(Object.entries(data));
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-100 via-purple-100 to-indigo-100 p-4">

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-6">

        <div className="flex justify-between items-center mb-4">

          <button
            onClick={handleBack}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-100 transition"
          >
            ← Back
          </button>

          <button
            onClick={handleEnd}
            className="px-4 py-2 rounded-lg border border-red-300 text-red-600 text-sm font-medium hover:bg-red-50 transition"
          >
            End Game
          </button>

        </div>

        <div className="text-center mb-5">

          <h1 className="text-3xl font-bold text-purple-700">
            Game Setup
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Enter player names and choose a category
          </p>

        </div>

        <div className="bg-purple-50 rounded-2xl p-5">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Player 1 Name
              </label>

              <input
                type="text"
                placeholder="Enter Player 1 Name"
                value={player1}
                onChange={(e) => setPlayer1(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none bg-white focus:ring-2 focus:ring-purple-500"
              />

            </div>

            <div>

              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Player 2 Name
              </label>

              <input
                type="text"
                placeholder="Enter Player 2 Name"
                value={player2}
                onChange={(e) => setPlayer2(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none bg-white focus:ring-2 focus:ring-purple-500"
              />

            </div>

          </div>

          <div className="mt-4">

            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Select Category
            </label>

            <CategoryList
              categories={categories}
              selectedCategory={category}
              setCategory={setCategory}
            />

          </div>

          <button
            onClick={handleStart}
            className="w-full mt-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition shadow-md"
          >
            Start Game
            <i className="fa-solid fa-play ml-2"></i>
          </button>

        </div>
      </div>
    </div>
  );
}

export default Setup;