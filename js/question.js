// import {  questionsContainer, quizOptionsForm } from "./index.js"

// export default class Question {
//   constructor(i) {
//     this.index = i;
//     this.difficulty = dataArray[i].difficulty;
//     this.question = dataArray[i].question;
//     this.category = dataArray[i].category;
//     this.correctAnswer = dataArray[i].correct_answer;
//     this.incorrectAnswers = dataArray[i].incorrect_answers;
//     this.allAnswers = this.getAllAnswers();
//     this.isAnswered = false;
//   }
//   displayQuestion = () => {
//     clearInterval(this.time);
//     let timer = 15;

//     questionsContainer.innerHTML = `      
//     <div class="game-card question-card">
      
//       <div class="xp-bar-container">
//         <div class="xp-bar-header">
//           <span class="xp-label"><i class="fa-solid fa-bolt"></i> Progress</span>
//           <span class="xp-value">Question ${this.index + 1}/${
//       dataArray.length
//     }</span>
//         </div>
//         <div class="xp-bar">
//           <div class="xp-bar-fill" style="width: ${Math.ceil(
//             (this.index + 1 / dataArray.length) * 100
//           )}%"></div>
//         </div>
//       </div>

//       <div class="stats-row">
//         <div class="stat-badge category">
//           <i class="fa-solid fa-bookmark"></i>
//           <span>${this.category}</span>
//         </div>
//         <div class="stat-badge difficulty easy">
//           <i class="fa-solid fa-face-smile"></i>
//           <span>${this.difficulty}</span>
//         </div>
//         <div class="stat-badge timer">
//           <i class="fa-solid fa-stopwatch"></i>
//           <span class="timer-value">${timer}</span>s
//         </div>
//         <div class="stat-badge counter">
//           <i class="fa-solid fa-gamepad"></i>
//           <span>${this.index + 1}/${dataArray.length}</span>
//         </div>
//       </div>

//       <h2 class="question-text">${this.question}</h2>

//       <div class="answers-grid">
// ${this.allAnswers
//   .map((answer, index) => {
//     return `  <button class="answer-btn" data-answer="${answer}">
//           <span class="answer-key">${index + 1}</span>
//           <span class="answer-text">${answer}</span>
//         </button>`;
//   })
//   .join("")}
//       </div>

//       <p class="keyboard-hint">
//         <i class="fa-regular fa-keyboard"></i> Press 1-4 to select
//       </p>

//       <div class="score-panel">
//         <div class="score-item">
//           <div class="score-item-label">Score</div>
//           <div class="score-item-value">${myQuiz.score}</div>
//         </div>
//       </div>
//     </div>
//    `;
//     const timerText = document.querySelector(".timer-value");
//     this.time = setInterval(() => {
//       timer--;
//       timerText.innerText = timer;

//       if (timer <= 3) {
//         const timerWarning = document.querySelector(".timer");
//         timerWarning.classList.add("warning");
//       }
//       if (timer === 0) {
//         clearInterval(this.time);
//         this.isAnswered = true;
//         questionsContainer.innerHTML = `  
//          <div class="time-up-message">
//           <i class="fa-solid fa-clock"></i> TIME'S UP!
//         </div>`;
//         setTimeout(() => {
//           this.getNextQuestion();
//         }, 1000);
//       }
//     }, 1000);
//   };
//   getAllAnswers = () => {
//     let allAnswersArray = [];
//     allAnswersArray = [...this.incorrectAnswers, this.correctAnswer].sort();
//     return allAnswersArray;
//   };
//   checkAnswer = (answer) => {
//     var selectedAnswer = answer.querySelector(".answer-text").innerText;
//     var allTheAnswers = document.querySelectorAll(".answer-btn");
//     if (this.isAnswered === false) {
//       //3ashan yakhod el egaba mara wahdaaa
//       this.isAnswered = true;

//       if (selectedAnswer == this.correctAnswer) {
//         myQuiz.score++;

//         answer.classList.add("correct");
//       } else {
//         answer.classList.add("wrong");

//         allTheAnswers.forEach((allBtns) => {
//           allBtns.classList.add("disabled");
//           answer.classList.remove("disabled");
//           let btn = allBtns.querySelector(".answer-text").innerText;
//           if (btn == this.correctAnswer) {
//             allBtns.classList.add("correct-reveal");
//             allBtns.classList.remove("disabled");
//           }
//         });
//       }
//     }
//     setTimeout(() => {
//       this.getNextQuestion();
//     }, 1000);
//   };
//   getNextQuestion = () => {
//     clearInterval(this.time);
//     this.index++;
//     if (this.index < dataArray.length) {
//       myQuestion = new Question(this.index);
//       myQuestion.displayQuestion();
//     } else {
//       setTimeout(() => {
//         myQuiz.showFinalResult();
//       }, 1000);
//     }
//   };
// }
