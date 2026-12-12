const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "Relational model kisne propose kiya tha?",
    answers: [
      { text: "E.F. Codd", correct: true },
      { text: "Peter Chen", correct: false },
      { text: "Dennis Ritchie", correct: false },
      { text: "Charles Babbage", correct: false },
    ],
  },
  {
    question: "Table ka structure (CREATE, ALTER, DROP) define karne ke liye kaunsi SQL sub-language use hoti hai?",
    answers: [
      { text: "TCL", correct: false },
      { text: "DML", correct: false },
      { text: "DDL", correct: true },
      { text: "DCL", correct: false },
    ],
  },
  {
    question: "Primary key ki kaunsi property hoti hai?",
    answers: [
      { text: "Duplicate allowed, NULL nahi", correct: false },
      { text: "Unique aur NOT NULL", correct: true },
      { text: "Unique aur NULL allowed", correct: false },
      { text: "Sirf NOT NULL", correct: false },
    ],
  },
  {
    question: "ACID properties mein 'I' ka matlab kya hai?",
    answers: [
      { text: "Isolation", correct: true },
      { text: "Interaction", correct: false },
      { text: "Indexing", correct: false },
      { text: "Integrity", correct: false },
    ],
  },
  {
    question: "Partial dependency kis normal form mein remove hoti hai?",
    answers: [
      { text: "1NF", correct: false },
      { text: "2NF", correct: true },
      { text: "BCNF", correct: false },
      { text: "3NF", correct: false },
    ],
  },

    {
         question: "Transitive dependency kis normal form mein remove hoti hai?",
        answers: [
  { text: "1NF", correct: false },
  { text: "2NF", correct: false },
  { text: "4NF", correct: false },
  { text: "3NF", correct: true },
],
  },

{
  question: "Kaunsa join left table ki saari rows deta hai, chahe right table mein match ho ya na ho?",
answers: [
  { text: "leff join", correct: true },
  { text: "inner join", correct: false },
  { text: "right join", correct: false },
  { text: "cross join", correct: false },
],
  },

];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}