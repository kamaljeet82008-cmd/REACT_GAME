import { useNavigate } from "react-router-dom";
function Welcome() {
  const navigate = useNavigate();
  function handlestart(){
    navigate("/setup")
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900 flex items-center justify-center">
      
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl px-12 py-14 text-center max-w-xl w-full">
        <div className="mb-6">
          <i className="fa-solid fa-trophy text-7xl text-yellow-400"></i>
        </div>
        <h1 className="text-5xl
         font-extrabold text-white mb-4">
          Trivia Battle
        </h1>
        <p className="text-xl text-gray-200 mb-2">
          Challenge Your Friend
        </p>
        <p className="text-gray-300 mb-8 leading-7">
          Test your knowledge across exciting categories,
          answer six questions, and become the ultimate
          Trivia Champion!
        </p>
        <button
          onClick={handlestart}
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition-all duration-300 hover:scale-105"
        >
          <i className="fa-solid fa-play mr-2"></i>
          Start Game
        </button>
        <div className="mt-10 flex justify-center gap-8 text-gray-300 text-lg">
          <div>
            <i className="fa-solid fa-user-group text-green-400"></i>
            <p className="text-sm mt-2">2 Players</p>
          </div>
          <div>
            <i className="fa-solid fa-circle-question text-blue-400"></i>
            <p className="text-sm mt-2">6 Questions</p>
          </div>
          <div>
            <i className="fa-solid fa-medal text-yellow-400"></i>
            <p className="text-sm mt-2">1 Winner</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Welcome;
