import Quiz from "./quiz.js";
import Question from "./question.js";
import { questionsContainer } from "./question.js";

export let myQuiz = {};
export let myQuestion = {};

const playerNameInput = document.getElementById("playerName");
const categoryInput = document.getElementById("categoryMenu");
const difficultyOptions = document.getElementById("difficultyOptions");
const questionsNumber = document.getElementById("questionsNumber");
const startQuizBtn = document.getElementById("startQuiz");

const startQuiz = async () => {
  const values = {
    playerName: playerNameInput.value,
    category: categoryInput.value,
    difficulty: difficultyOptions.value,
    numbers: questionsNumber.value,
  };

  if (values.numbers == 0 || values.numbers == "") {
    const errorNumbers = document.querySelector(".form-error");
    errorNumbers.classList.remove("hidden");
    return;
  }

  myQuiz = new Quiz(values);
  myQuiz.hideForm();
  myQuiz.showLoading();
  await myQuiz.fetchQuestions();

  myQuestion = new Question(0);
  window.currentQuestion = myQuestion; 
  myQuestion.displayQuestion();
};

startQuizBtn.addEventListener("click", () => {
  startQuiz();
});

questionsContainer.addEventListener("click", (e) => {
  const choice = e.target.closest(".answer-btn");
  const restartBtn = e.target.closest(".btn-restart");
  const retryBtn = e.target.closest(".retry-btn");

  if (choice != null && window.currentQuestion) {
    window.currentQuestion.checkAnswer(choice);
  }
  if (restartBtn != null) {
    setTimeout(() => {
      myQuiz.restartQuiz();
    }, 500);
  }
  if (retryBtn != null) {
    setTimeout(() => {
      myQuiz.restartQuiz();
    }, 500);
  }
});
