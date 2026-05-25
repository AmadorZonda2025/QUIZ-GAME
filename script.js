// Dom ELements
const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const answerContainer = document.getElementById('answers-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartBtn = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress');

// quiz data

const quizQuestions = [
    {
        question: "What is the capital of Angola?",
        answers: [
            { text: "Luanda", correct: true },
            { text: "Benguela", correct: false },
            { text: "Huambo", correct: false },
            { text: "Lubango", correct: false }
        ]
    },
    {
        question: "What is the largest planet in our solar system?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Jupiter", correct: true },
            { text: "Saturn", correct: false },
            { text: "Mars", correct: false }
        ]
    },
    {
        question: "What is the greatest river in the world?",
        answers: [
            { text: "Amazon", correct: true },
            { text: "Nile", correct: false },
            { text: "Yangtze", correct: false },
            { text: "Mississippi", correct: false }
        ]

    },
    {
        question: "What is the largest mammal in the world?",
        answers: [
            { text: "Blue Whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false },
            { text: "Hippopotamus", correct: false }
        ]
    },
    {
        question: "What is the smallest country in the world?",
        answers: [
            { text: "Vatican City", correct: true },
            { text: "Monaco", correct: false },
            { text: "Nauru", correct: false },
            { text: "San Marino", correct: false }
        ]
    }
]

// quiz state variables
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    showQuestion();
}

function showQuestion() {
    // reset state
    answersDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = ((currentQuestionIndex) / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + '%';
    questionText.textContent = currentQuestion.question;

    // todo: explain this in a second
    answerContainer.innerHTML = '';
    currentQuestion.answers.forEach(answer => {
        const answerBtn = document.createElement('button');
        answerBtn.textContent = answer.text;
        answerBtn.classList.add('answer-btn');

        // what is dataset? it allows us to store custom data attributes on HTML elements. In this case, we are storing whether the answer is correct or not.
        answerBtn.dataset.correct = answer.correct;
        answerBtn.addEventListener('click', selectAnswer);
        answerContainer.appendChild(answerBtn);
    });

}

function selectAnswer(e) {
    if (answersDisabled) return;

    answersDisabled = true;
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === 'true';

    // todo: explain this in sec
    Array.from(answerContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct")
        } else if(button === selectedBtn){
            button.classList.add("incorrect")
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;
        // check if the questions is over
        if(currentQuestionIndex <quizQuestions.length){
            showQuestion();
        }
        else{
            showResults();
        }
    }, 1000)
}

function showResults(){
    quizScreen.classList.remove('active');
     resultScreen.classList.add('active');
     finalScoreSpan.textContent = score;
     const percentage = (score / quizQuestions.length) * 100;
     if(percentage >= 80){
        resultMessage.textContent = "Excellent work!";
     }
     else if(percentage >= 50){
        resultMessage.textContent = "Good job!";
     }
     else{
        resultMessage.textContent = "Better luck next time!";
     }
}
function restartQuiz() {
    resultScreen.classList.remove('active');
    startQuiz();
}