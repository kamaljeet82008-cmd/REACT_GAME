const initialState = {
  currentQuestionIndex: 0,
  currentPlayer: 1,
};

function gameReducer(state, action) {
  switch (action.type) {
    case "SUBMIT_ANSWER":
      return {
        ...state,
        currentQuestionIndex: state.currentQuestionIndex + 1,
        currentPlayer: state.currentPlayer === 1 ? 2 : 1,
      };

    default:
      return state;
  }
}

export { initialState };
export default gameReducer;