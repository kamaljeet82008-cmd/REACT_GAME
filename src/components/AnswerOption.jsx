import React from "react";

function AnswerOption({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full border p-3 rounded-lg hover:bg-purple-600 hover:text-white transition"
    >
      {text}
    </button>
  );
}

export default React.memo(AnswerOption);