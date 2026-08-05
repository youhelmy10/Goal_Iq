
const question = document.getElementById("question");
const questionNumber = document.getElementById("question-number");
const answerButtons = document.querySelectorAll(".answer-btn");
const nextButton = document.querySelector(".next-btn");
const timer = document.querySelector(".timer");
const finalScore = document.getElementById("final-score");
const quiz = document.querySelector(".quiz");
const result = document.querySelector(".result");
const playAgainBtn = document.querySelector(".play-again-btn");
const startQuiz = document.getElementById("start-quiz");
const hero = document.querySelector(".hero");


const questions = [

    {
        question: "Which club has won the most UEFA Champions League titles?",
        answers: [
            "Barcelona",
            "Real Madrid",
            "Bayern Munich",
            "Liverpool"
        ],
        correct: 1
    },

    {
        question: "Who won the FIFA World Cup in 2010?",

        answers: [
            "Brazil",
            "Germany",
            "Spain",
            "Argentina"
        ],

        correct: 2
    },

    {
        question: "Which country won the 2022 FIFA World Cup?",

        answers: [
            "France",
            "Argentina",
            "Brazil",
            "Croatia"
        ],

        correct: 1
    },

    {
        question: "Which club is known as The Catalans?",

        answers: [
            "Real Madrid",
            "Manchester City",
            "Barcelona",
            "Juventus"
        ],

        correct: 2
    },

    {
        question: "Who is known as 'The Egyptian King'?",

        answers: [
            "Mohamed Salah",
            "Riyad Mahrez",
            "Sadio Mane",
            "Hakimi"
        ],

        correct: 0
    }
];


let currentQuestion = 0;
let score = 0;
let answered = false;
let timeLeft = 15;
let interval;

function showQuestion() {

    answered = false;
    nextButton.disabled = true;
    answerButtons.forEach((button) => {
    button.classList.remove("correct");
    button.classList.remove("wrong");

});
    question.textContent = questions[currentQuestion].question;
     questionNumber.textContent = currentQuestion + 1;
     answerButtons.forEach((button, index) => {
        button.textContent = questions[currentQuestion].answers[index];

    });
      startTimer();

}


function startTimer() {

    clearInterval(interval);

    timeLeft = 15;

    timer.textContent = "⏱ " + timeLeft + "s";

    interval = setInterval(() => {

        timeLeft--;

       timer.textContent = "⏱ " + timeLeft + "s";

        if (timeLeft === 0) {

            clearInterval(interval);

            nextButton.disabled = false;

        }

    }, 1000);

}



startQuiz.addEventListener("click", () => {

    quiz.style.display = "block";

    quiz.scrollIntoView({

        behavior: "smooth"

    });

    showQuestion();

});
answerButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

         if (answered) return;

         answered = true;
         clearInterval(interval);
         nextButton.disabled = false;

     if (index === questions[currentQuestion].correct) {

       score++;

    button.classList.add("correct");

     } else {

    button.classList.add("wrong");

    }

    });

});

nextButton.addEventListener("click", () => {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        quiz.style.display = "none";
        result.style.display = "block";
       finalScore.textContent = score + " / " + questions.length;

    }

});

playAgainBtn.addEventListener("click", () => {

    currentQuestion = 0;

    score = 0;

    answered = false;

    result.style.display = "none";

    quiz.style.display = "block";

    showQuestion();

});
