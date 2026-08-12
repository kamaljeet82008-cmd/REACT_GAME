import { useEffect, useState } from "react";

function useFetchQuestions(category) {
  const [questions, setQuestions] = useState([]);

  async function fetchQuestions() {
    try {
      const [easyRes, mediumRes, hardRes] = await Promise.all([
        fetch(
          `https://the-trivia-api.com/v2/questions?limit=2&categories=${category}&difficulties=easy&type=multiple`
        ),
        fetch(
          `https://the-trivia-api.com/v2/questions?limit=2&categories=${category}&difficulties=medium&type=multiple`
        ),
        fetch(
          `https://the-trivia-api.com/v2/questions?limit=2&categories=${category}&difficulties=hard&type=multiple`
        ),
      ]);

      const easy = await easyRes.json();
      const medium = await mediumRes.json();
      const hard = await hardRes.json();

      setQuestions([
        ...easy,
        ...medium,
        ...hard,
      ]);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (category) {
      setQuestions([]);
      fetchQuestions();
    }
  }, [category]);

  return {
    questions,
  };
}

export default useFetchQuestions;