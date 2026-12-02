const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "delhi"
    },
    {
        question: "Which planet is known as the Blue Planet?",
        answer: "earth"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the Cm of Delhi?",
        answer: "rekha gupta"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct!");
            score++;
        } 
        else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz game is Over! Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();
