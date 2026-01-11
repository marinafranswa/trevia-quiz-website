const quizOptionsForm = document.getElementById("quizOptions");
const playerNameInput = document.getElementById("playerName");
const categoryInput = document.getElementById("categoryMenu");
const difficultyOptions = document.getElementById("difficultyOptions");
const questionsNumber = document.getElementById("questionsNumber");
const startQuizBtn = document.getElementById("startQuiz");
const questionsContainer = document.getElementById("questionsContainer");

const loadingOverlay = document.querySelector(".loading-overlay");
var dataArray = [];
var myQuiz = {};
var myQuestion = {};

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
  myQuestion.displayQuestion();
};

class Quiz {
  constructor(values) {
    this.score = 0;
    this.playerName = values.playerName;
    this.category = values.category;
    this.difficulty = values.difficulty;
    this.numbers = values.numbers;
  }
  saveLocaly = () => {
    const QuizData = {
      name: this.playerName || "playerName",
      score: this.score,
      total: dataArray.length,
      percentage: Math.ceil((this.score / dataArray.length) * 100),
      difficulty: this.difficulty,
      category: this.category,
    };
    let results = JSON.parse(localStorage.getItem("quizResults")) || [];
    results.push(QuizData);
    results.sort((a, b) =>  b.percentage-a.percentage)
    console.log(results);
    
    localStorage.setItem("quizResults", JSON.stringify(results));
  };
  getAllResults = () => {
    const results = localStorage.getItem("quizResults");
    return results ? JSON.parse(results) : [];
  };
  showLoading = () => {
    questionsContainer.innerHTML = `<div class="loading-overlay">
      <div class="loading-spinner"></div>
      <p class="loading-text">Loading Questions...</p>
    </div>`;
  };
  fetchQuestions = async () => {
    try {
      let response = await fetch(
        `https://opentdb.com/api.php?amount=${this.numbers}&category=${this.category}&difficulty=${this.difficulty}`
      );
      let payload = await response.json();
      if (response.ok == false) {
        throw new Error(`Error: ${response.status}`);
      }
      if (payload.response_code == 0) {
        dataArray = payload.results;
      } else {
        throw new Error(`Error fetching questions from API`);
      }
    } catch (error) {
      questionsContainer.innerHTML = ` 
         <div class="game-card error-card">
      <div class="error-icon">
        <i class="fa-solid fa-triangle-exclamation"></i>
      </div>
      <h3 class="error-title">Oops! Something went wrong</h3>
      <p class="error-message">Failed to load questions. Please try again.</p>
      <button class="btn-play retry-btn">
        <i class="fa-solid fa-rotate-right"></i> Try Again
      </button>
    </div>`;
      console.log(error);
    }
  };
  hideForm = () => {
    quizOptionsForm.classList.add("hidden");
  };
  showFinalResult = () => {
    this.saveLocaly();
    const topScores = this.getAllResults();
    questionsContainer.innerHTML = `
    <div class="game-card results-card">
      <h2 class="results-title">Quiz Complete!</h2>
        <p class="results-score-display">${this.score}/${dataArray.length}</p>
        <p class="results-percentage">${Math.ceil(
          (this.score / dataArray.length) * 100
        )}% Accuracy</p>
        
       ${
         this.score === dataArray.length
           ? ` <div class="new-record-badge">
          <i class="fa-solid fa-star"></i> New High Score!
        </div>`
           : ``
       }
        
        <div class="leaderboard">
          <h4 class="leaderboard-title">
            <i class="fa-solid fa-trophy"></i> Leaderboard
          </h4>
          <ul class="leaderboard-list">
              ${topScores
                .map(
                  (QuizData, index) => `
            <li class="leaderboard-item ${index === 0 ? "gold" : ""}">
              <span class="leaderboard-rank">#${index + 1}</span>
              <span class="leaderboard-name">${QuizData.name}</span> 
              <span class="leaderboard-score">${QuizData.percentage}%</span>
            </li>
          `
                )
                .join("")}
            
          </ul>
        </div>
      
      <div class="action-buttons">
        <button class="btn-restart">
          <i class="fa-solid fa-rotate-right"></i> Play Again
        </button>
      </div>
    </div>`;
  };
  restartQuiz = () => {
    window.location.reload();
  };
}

class Question {
  constructor(i) {
    this.index = i;
    this.difficulty = dataArray[i].difficulty;
    this.question = dataArray[i].question;
    this.category = dataArray[i].category;
    this.correctAnswer = dataArray[i].correct_answer;
    this.incorrectAnswers = dataArray[i].incorrect_answers;
    this.allAnswers = this.getAllAnswers();
    this.isAnswered = false;
  }
  displayQuestion = () => {
    clearInterval(this.time);
    let timer = 15;

    questionsContainer.innerHTML = `      
    <div class="game-card question-card">
      
      <div class="xp-bar-container">
        <div class="xp-bar-header">
          <span class="xp-label"><i class="fa-solid fa-bolt"></i> Progress</span>
          <span class="xp-value">Question ${this.index + 1}/${
      dataArray.length
    }</span>
        </div>
        <div class="xp-bar">
          <div class="xp-bar-fill" style="width: ${Math.ceil(
            (this.index + 1 / dataArray.length) * 100
          )}%"></div>
        </div>
      </div>

      <div class="stats-row">
        <div class="stat-badge category">
          <i class="fa-solid fa-bookmark"></i>
          <span>${this.category}</span>
        </div>
        <div class="stat-badge difficulty easy">
          <i class="fa-solid fa-face-smile"></i>
          <span>${this.difficulty}</span>
        </div>
        <div class="stat-badge timer">
          <i class="fa-solid fa-stopwatch"></i>
          <span class="timer-value">${timer}</span>s
        </div>
        <div class="stat-badge counter">
          <i class="fa-solid fa-gamepad"></i>
          <span>${this.index + 1}/${dataArray.length}</span>
        </div>
      </div>

      <h2 class="question-text">${this.question}</h2>

      <div class="answers-grid">
${this.allAnswers
  .map((answer, index) => {
    return `  <button class="answer-btn" data-answer="${answer}">
          <span class="answer-key">${index + 1}</span>
          <span class="answer-text">${answer}</span>
        </button>`;
  })
  .join("")}
      </div>

      <p class="keyboard-hint">
        <i class="fa-regular fa-keyboard"></i> Press 1-4 to select
      </p>

      <div class="score-panel">
        <div class="score-item">
          <div class="score-item-label">Score</div>
          <div class="score-item-value">${myQuiz.score}</div>
        </div>
      </div>
    </div>
   `;
    const timerText = document.querySelector(".timer-value");
    this.time = setInterval(() => {
      timer--;
      timerText.innerText = timer;

      if (timer <= 3) {
        const timerWarning = document.querySelector(".timer");
        timerWarning.classList.add("warning");
      }
      if (timer === 0) {
        clearInterval(this.time);
        this.isAnswered = true;
        questionsContainer.innerHTML = `  
         <div class="time-up-message">
          <i class="fa-solid fa-clock"></i> TIME'S UP!
        </div>`;
        setTimeout(() => {
          this.getNextQuestion();
        }, 1000);
      }
    }, 1000);
  };
  getAllAnswers = () => {
    let allAnswersArray = [];
    allAnswersArray = [...this.incorrectAnswers, this.correctAnswer].sort();
    return allAnswersArray;
  };
  checkAnswer = (answer) => {
    var selectedAnswer = answer.querySelector(".answer-text").innerText;
    var allTheAnswers = document.querySelectorAll(".answer-btn");
    if (this.isAnswered === false) {
      //3ashan yakhod el egaba mara wahdaaa
      this.isAnswered = true;

      if (selectedAnswer == this.correctAnswer) {
        myQuiz.score++;

        answer.classList.add("correct");
      } else {
        answer.classList.add("wrong");

        allTheAnswers.forEach((allBtns) => {
          allBtns.classList.add("disabled");
          answer.classList.remove("disabled");
          let btn = allBtns.querySelector(".answer-text").innerText;
          if (btn == this.correctAnswer) {
            allBtns.classList.add("correct-reveal");
            allBtns.classList.remove("disabled");
          }
        });
      }
    }
    setTimeout(() => {
      this.getNextQuestion();
    }, 1000);
  };
  getNextQuestion = () => {
    clearInterval(this.time);
    this.index++;
    if (this.index < dataArray.length) {
      myQuestion = new Question(this.index);
      myQuestion.displayQuestion();
    } else {
      setTimeout(() => {
        myQuiz.showFinalResult();
      }, 1000);
    }
  };
}
startQuizBtn.addEventListener("click", () => {
  startQuiz();
});
questionsContainer.addEventListener("click", (e) => {
  const choice = e.target.closest(".answer-btn");
  const restartBtn = e.target.closest(".btn-restart");
  const retryBtn = e.target.closest(".retry-btn");
  if (choice != null) {
    myQuestion.checkAnswer(choice);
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
