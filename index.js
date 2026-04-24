// 1. Data Structure
const quizData = [
  {
    question: "Which keyword is used to define a constant in JS?",
    options: ["var", "let", "const", "fixed"],
    correctIndex: 2,
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctIndex: 0,
  },
  {
    question: "What is the result of 2 + '2' in JavaScript?",
    options: ["4", "22", "NaN", "Error"],
    correctIndex: 1,
  },
];

// 2. Selectors & State
const questionEl = document.getElementById("question-text");
const optionsContainer = document.getElementById("answer-options");
const nextBtn = document.getElementById("next-btn");
const progressEl = document.getElementById("progress-text");

let currentIndex = 0;
let score = 0;

// 3. Core Functions
function startQuiz() {
  currentIndex = 0;
  score = 0;
  renderQuestion();
}

function renderQuestion() {
  resetDisplay();
  const currentData = quizData[currentIndex];

  // Update UI text
  progressEl.innerText = `Question ${currentIndex + 1} of ${quizData.length}`;
  questionEl.innerText = currentData.question;

  // Generate option buttons
  currentData.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.style.display = "block";
    btn.style.marginBottom = "8px";
    btn.onclick = () => handleSelection(index, btn);
    optionsContainer.appendChild(btn);
  });
}

function handleSelection(selectedIndex, clickedBtn) {
  const correct = quizData[currentIndex].correctIndex;

  // Check answer & update score
  if (selectedIndex === correct) {
    score++;
    clickedBtn.innerText += " ✅";
  } else {
    clickedBtn.innerText += " ❌";
  }

  // Disable all buttons after choice
  Array.from(optionsContainer.children).forEach((btn) => (btn.disabled = true));

  // Show 'Next' or 'Finish'
  nextBtn.style.display = "block";
  nextBtn.innerText =
    currentIndex === quizData.length - 1 ? "See Final Score" : "Next Question";
}

function resetDisplay() {
  nextBtn.style.display = "none";
  optionsContainer.innerHTML = "";
}

// 4. Event Listeners
nextBtn.onclick = () => {
  currentIndex++;
  if (currentIndex < quizData.length) {
    renderQuestion();
  } else {
    showResults();
  }
};

function showResults() {
  resetDisplay();
  progressEl.innerText = "Quiz Complete!";
  questionEl.innerText = `You scored ${score} out of ${quizData.length}`;

  // Turn the next button into a restart button
  nextBtn.innerText = "Restart Quiz";
  nextBtn.style.display = "block";
  nextBtn.onclick = () => location.reload();
}

startQuiz();
