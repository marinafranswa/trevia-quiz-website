// import { questionsContainer, quizOptionsForm,dataArray } from "./index.js";

// export default class Quiz {
//   constructor(values) {
//     this.score = 0;
//     this.playerName = values.playerName;
//     this.category = values.category;
//     this.difficulty = values.difficulty;
//     this.numbers = values.numbers;
//   }
//   saveLocaly = () => {
//     const QuizData = {
//       name: this.playerName || "playerName",
//       score: this.score,
//       total: dataArray.length,
//       percentage: Math.ceil((this.score / dataArray.length) * 100),
//       difficulty: this.difficulty,
//       category: this.category,
//     };
//     let results = JSON.parse(localStorage.getItem("quizResults")) || [];
//     results.push(QuizData);
//     results.sort((a, b) => b.percentage - a.percentage);
//     console.log(results);

//     localStorage.setItem("quizResults", JSON.stringify(results));
//   };
//   getAllResults = () => {
//     const results = localStorage.getItem("quizResults");
//     return results ? JSON.parse(results) : [];
//   };
//   showLoading = () => {
//     questionsContainer.innerHTML = `<div class="loading-overlay">
//       <div class="loading-spinner"></div>
//       <p class="loading-text">Loading Questions...</p>
//     </div>`;
//   };
//   fetchQuestions = async () => {
//     try {
//       let response = await fetch(
//         `https://opentdb.com/api.php?amount=${this.numbers}&category=${this.category}&difficulty=${this.difficulty}`
//       );
//       let payload = await response.json();
//       if (response.ok == false) {
//         throw new Error(`Error: ${response.status}`);
//       }
//       if (payload.response_code == 0) {
//         dataArray = payload.results;
//       } else {
//         throw new Error(`Error fetching questions from API`);
//       }
//     } catch (error) {
//       questionsContainer.innerHTML = ` 
//          <div class="game-card error-card">
//       <div class="error-icon">
//         <i class="fa-solid fa-triangle-exclamation"></i>
//       </div>
//       <h3 class="error-title">Oops! Something went wrong</h3>
//       <p class="error-message">Failed to load questions. Please try again.</p>
//       <button class="btn-play retry-btn">
//         <i class="fa-solid fa-rotate-right"></i> Try Again
//       </button>
//     </div>`;
//       console.log(error);
//     }
//   };
//   hideForm = () => {
//     quizOptionsForm.classList.add("hidden");
//   };
//   showFinalResult = () => {
//     this.saveLocaly();
//     const topScores = this.getAllResults();
//     questionsContainer.innerHTML = `
//     <div class="game-card results-card">
//       <h2 class="results-title">Quiz Complete!</h2>
//         <p class="results-score-display">${this.score}/${dataArray.length}</p>
//         <p class="results-percentage">${Math.ceil(
//           (this.score / dataArray.length) * 100
//         )}% Accuracy</p>
        
//        ${
//          this.score === dataArray.length
//            ? ` <div class="new-record-badge">
//           <i class="fa-solid fa-star"></i> New High Score!
//         </div>`
//            : ``
//        }
        
//         <div class="leaderboard">
//           <h4 class="leaderboard-title">
//             <i class="fa-solid fa-trophy"></i> Leaderboard
//           </h4>
//           <ul class="leaderboard-list">
//               ${topScores
//                 .map(
//                   (QuizData, index) => `
//             <li class="leaderboard-item ${index === 0 ? "gold" : ""}">
//               <span class="leaderboard-rank">#${index + 1}</span>
//               <span class="leaderboard-name">${QuizData.name}</span> 
//               <span class="leaderboard-score">${QuizData.percentage}%</span>
//             </li>
//           `
//                 )
//                 .join("")}
            
//           </ul>
//         </div>
      
//       <div class="action-buttons">
//         <button class="btn-restart">
//           <i class="fa-solid fa-rotate-right"></i> Play Again
//         </button>
//       </div>
//     </div>`;
//   };
//   restartQuiz = () => {
//     window.location.reload();
//   };
// }
