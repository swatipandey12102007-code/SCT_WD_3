/* =========================================
   QUIZ QUESTIONS
   type: "single" | "multi" | "fill"

   single -> options[], answer = single index
   multi  -> options[], answer = array of indices (all must be selected)
   fill   -> answer = array of accepted strings (case-insensitive)
========================================= */

const questions = [

    {
        type: "single",
        question: "Which language is primarily used to structure a web page?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        answer: 0,
        category: "Web Development"
    },

    {
        type: "single",
        question: "Which language is used to style HTML elements?",
        options: [
            "Java",
            "CSS",
            "Python",
            "SQL"
        ],
        answer: 1,
        category: "Web Development"
    },

    {
        type: "single",
        question: "Which language is mainly used to add interactivity to web pages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "XML"
        ],
        answer: 2,
        category: "Web Development"
    },

    {
        type: "multi",
        question: "Which of the following are core front-end web technologies? (Select all that apply)",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "MySQL"
        ],
        answer: [0, 1, 2],
        category: "Web Development"
    },

    {
        type: "single",
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Computer Processing User"
        ],
        answer: 0,
        category: "Computer Science"
    },

    {
        type: "single",
        question: "Which data structure follows the LIFO principle?",
        options: [
            "Queue",
            "Array",
            "Stack",
            "Linked List"
        ],
        answer: 2,
        category: "Data Structures"
    },

    {
        type: "multi",
        question: "Which of these are valid JavaScript data types? (Select all that apply)",
        options: [
            "String",
            "Boolean",
            "Float",
            "Number"
        ],
        answer: [0, 1, 3],
        category: "JavaScript"
    },

    {
        type: "single",
        question: "Which symbol is commonly used for comments in JavaScript?",
        options: [
            "//",
            "...",
            "#",
            "**"
        ],
        answer: 0,
        category: "JavaScript"
    },

    {
        type: "single",
        question: "Which HTML attribute is used to specify the destination of a link?",
        options: [
            "src",
            "href",
            "link",
            "target"
        ],
        answer: 1,
        category: "HTML"
    },

    {
        type: "single",
        question: "Which CSS property is used to change the background color?",
        options: [
            "font-color",
            "background-color",
            "color-background",
            "bg-color"
        ],
        answer: 1,
        category: "CSS"
    },

    {
        type: "fill",
        question: "Fill in the blank: DOM stands for ______ Object Model.",
        answer: ["document"],
        category: "JavaScript"
    },

    {
        type: "single",
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: [
            "var",
            "let",
            "constant",
            "const"
        ],
        answer: 3,
        category: "JavaScript"
    },

    {
        type: "fill",
        question: "Fill in the blank: CSS stands for Cascading ______ Sheets.",
        answer: ["style", "style sheets", "stylesheets"],
        category: "CSS"
    },

    {
        type: "single",
        question: "What does HTML stand for?",
        options: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "HyperText Modern Language",
            "HyperText Markup Level"
        ],
        answer: 0,
        category: "HTML"
    },

    {
        type: "fill",
        question: "Fill in the blank: In CSS, the ______ property is used to change text color.",
        answer: ["color"],
        category: "CSS"
    }

];


/* =========================================
   VARIABLES
========================================= */

let currentQuestion = 0;

let score = 0;

let selectedAnswer = false;

let selectedOptions = [];


/* =========================================
   ELEMENTS
========================================= */

const startScreen =
    document.getElementById("start-screen");

const quizScreen =
    document.getElementById("quiz-screen");

const resultScreen =
    document.getElementById("result-screen");

const startButton =
    document.getElementById("start-btn");

const nextButton =
    document.getElementById("next-btn");

const submitButton =
    document.getElementById("submit-btn");

const restartButton =
    document.getElementById("restart-btn");

const questionElement =
    document.getElementById("question");

const optionsContainer =
    document.getElementById("options");

const fillBlankContainer =
    document.getElementById("fill-blank-container");

const fillBlankInput =
    document.getElementById("fill-blank-input");

const fillAnswerReveal =
    document.getElementById("fill-answer-reveal");

const categoryElement =
    document.getElementById("category");

const typeBadge =
    document.getElementById("type-badge");

const questionNumber =
    document.getElementById("question-number");

const progressBar =
    document.getElementById("progress-bar");

const currentScore =
    document.getElementById("current-score");

const answerStatus =
    document.getElementById("answer-status");

const finalScore =
    document.getElementById("final-score");

const finalTotal =
    document.getElementById("final-total");

const totalQuestionsCard =
    document.getElementById("total-questions-card");

const correctAnswers =
    document.getElementById("correct-answers");

const wrongAnswers =
    document.getElementById("wrong-answers");

const percentage =
    document.getElementById("percentage");

const resultMessage =
    document.getElementById("result-message");


/* Reflect true question count on the start screen */

totalQuestionsCard.textContent = questions.length;

finalTotal.textContent = `/ ${questions.length}`;


/* =========================================
   TYPE LABELS
========================================= */

const typeLabels = {
    single: "Single Select",
    multi: "Multi Select",
    fill: "Fill in the Blank"
};


/* =========================================
   START QUIZ
========================================= */

startButton.addEventListener("click", () => {

    currentQuestion = 0;

    score = 0;

    startScreen.classList.remove("active");

    resultScreen.classList.remove("active");

    quizScreen.classList.add("active");

    currentScore.textContent = score;

    showQuestion();

});


/* =========================================
   DISPLAY QUESTION
========================================= */

function showQuestion() {

    selectedAnswer = false;

    selectedOptions = [];

    nextButton.disabled = true;

    submitButton.disabled = true;

    fillAnswerReveal.textContent = "";

    fillAnswerReveal.classList.remove("show");

    const question =
        questions[currentQuestion];

    questionElement.textContent =
        question.question;

    categoryElement.textContent =
        question.category;

    typeBadge.textContent =
        typeLabels[question.type] || "Single Select";

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    const progress =
        ((currentQuestion) / questions.length) * 100;

    progressBar.style.width =
        `${progress}%`;

    optionsContainer.innerHTML = "";

    fillBlankInput.value = "";

    fillBlankInput.disabled = false;


    /* Reset status text and layout per type */

    if (question.type === "multi") {

        answerStatus.textContent =
            "Select all that apply, then submit";

        optionsContainer.style.display = "grid";

        fillBlankContainer.classList.remove("active");

        submitButton.classList.add("show");

        buildOptions(question);

    } else if (question.type === "fill") {

        answerStatus.textContent =
            "Type your answer, then submit";

        optionsContainer.style.display = "none";

        fillBlankContainer.classList.add("active");

        submitButton.classList.add("show");

        fillBlankInput.focus();

    } else {

        /* default: single */

        answerStatus.textContent =
            "Select an answer";

        optionsContainer.style.display = "grid";

        fillBlankContainer.classList.remove("active");

        submitButton.classList.remove("show");

        buildOptions(question);

    }

}


/* =========================================
   BUILD OPTIONS (single / multi)
========================================= */

function buildOptions(question) {

    optionsContainer.classList.toggle(
        "multi-select",
        question.type === "multi"
    );

    question.options.forEach(
        (option, index) => {

            const optionButton =
                document.createElement("button");

            optionButton.classList.add("option");

            optionButton.innerHTML = `
    <span class="option-letter">
        ${String.fromCharCode(65 + index)}
    </span>
    <span class="option-text">${option}</span>
`;

            if (question.type === "multi") {

                optionButton.addEventListener(
                    "click",
                    () => toggleOption(index, optionButton)
                );

            } else {

                optionButton.addEventListener(
                    "click",
                    () => selectAnswer(index, optionButton)
                );

            }

            optionsContainer.appendChild(
                optionButton
            );

        }
    );
}


/* =========================================
   SELECT ANSWER (single select — locks immediately)
========================================= */

function selectAnswer(
    selectedIndex,
    selectedButton
) {

    if (selectedAnswer) {
        return;
    }

    selectedAnswer = true;

    const correctIndex =
        questions[currentQuestion].answer;

    const allOptions =
        document.querySelectorAll(".option");


    /* Disable all options */

    allOptions.forEach(
        button => {

            button.classList.add("disabled");

        }
    );


    /* Check answer */

    if (selectedIndex === correctIndex) {

        selectedButton.classList.add("correct");

        score++;

        currentScore.textContent = score;

        answerStatus.textContent =
            "✓ Correct answer!";

    } else {

        selectedButton.classList.add("wrong");

        allOptions[correctIndex]
            .classList.add("correct");

        answerStatus.textContent =
            "✗ Incorrect answer.";

    }

    finishQuestionUI();

}


/* =========================================
   TOGGLE OPTION (multi select — no lock until submit)
========================================= */

function toggleOption(index, button) {

    if (selectedAnswer) {
        return;
    }

    const alreadySelected =
        selectedOptions.includes(index);

    if (alreadySelected) {

        selectedOptions =
            selectedOptions.filter(i => i !== index);

        button.classList.remove("selected");

    } else {

        selectedOptions.push(index);

        button.classList.add("selected");

    }

    submitButton.disabled =
        selectedOptions.length === 0;

}


/* =========================================
   SUBMIT BUTTON (multi select + fill in the blank)
========================================= */

submitButton.addEventListener("click", () => {

    if (selectedAnswer) {
        return;
    }

    const question =
        questions[currentQuestion];

    if (question.type === "multi") {

        checkMultiAnswer(question);

    } else if (question.type === "fill") {

        checkFillAnswer(question);

    }

});


/* =========================================
   CHECK MULTI-SELECT ANSWER
========================================= */

function checkMultiAnswer(question) {

    selectedAnswer = true;

    const allOptions =
        document.querySelectorAll(".option");

    allOptions.forEach(
        button => button.classList.add("disabled")
    );

    const correctSet =
        [...question.answer].sort().join(",");

    const selectedSet =
        [...selectedOptions].sort().join(",");

    const isCorrect =
        correctSet === selectedSet;


    /* Mark every correct option green */

    question.answer.forEach(index => {

        allOptions[index].classList.add("correct");

    });


    /* Mark wrongly-selected options red */

    selectedOptions.forEach(index => {

        if (!question.answer.includes(index)) {

            allOptions[index].classList.add("wrong");

        }

    });

    if (isCorrect) {

        score++;

        currentScore.textContent = score;

        answerStatus.textContent =
            "✓ Correct answer!";

    } else {

        answerStatus.textContent =
            "✗ Incorrect — correct options highlighted.";

    }

    finishQuestionUI();

}


/* =========================================
   CHECK FILL-IN-THE-BLANK ANSWER
========================================= */

function checkFillAnswer(question) {

    selectedAnswer = true;

    fillBlankInput.disabled = true;

    const userValue =
        fillBlankInput.value.trim().toLowerCase();

    const isCorrect =
        question.answer
            .map(a => a.toLowerCase())
            .includes(userValue);

    if (isCorrect && userValue !== "") {

        fillBlankInput.classList.add("correct");

        score++;

        currentScore.textContent = score;

        answerStatus.textContent =
            "✓ Correct answer!";

    } else {

        fillBlankInput.classList.add("wrong");

        answerStatus.textContent =
            "✗ Incorrect answer.";

        fillAnswerReveal.textContent =
            `Accepted answer: ${question.answer[0]}`;

        fillAnswerReveal.classList.add("show");

    }

    finishQuestionUI();

}


/* =========================================
   SHARED "QUESTION FINISHED" UI STATE
========================================= */

function finishQuestionUI() {

    submitButton.classList.remove("show");

    nextButton.disabled = false;


    /* Change button text on final question */

    if (
        currentQuestion ===
        questions.length - 1
    ) {

        nextButton.textContent =
            "View Result 🏆";

    } else {

        nextButton.textContent =
            "Next Question →";

    }

}


/* =========================================
   NEXT QUESTION
========================================= */

nextButton.addEventListener(
    "click",
    () => {

        if (!selectedAnswer) {
            return;
        }

        currentQuestion++;

        if (
            currentQuestion <
            questions.length
        ) {

            showQuestion();

        } else {

            showResult();

        }

    }
);


/* Enable the Submit button once the user has typed something */

fillBlankInput.addEventListener("input", () => {

    if (selectedAnswer) {
        return;
    }

    submitButton.disabled =
        fillBlankInput.value.trim() === "";

});


/* Allow pressing Enter to submit a fill-in-the-blank answer */

fillBlankInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter" && !selectedAnswer) {

        e.preventDefault();

        if (fillBlankInput.value.trim() !== "") {

            checkFillAnswer(questions[currentQuestion]);

        }

    }

});


/* =========================================
   SHOW RESULT
========================================= */

function showResult() {

    quizScreen.classList.remove("active");

    resultScreen.classList.add("active");

    progressBar.style.width = "100%";

    finalScore.textContent = score;

    const total =
        questions.length;

    const wrong =
        total - score;

    const percentageValue =
        Math.round((score / total) * 100);

    correctAnswers.textContent =
        score;

    wrongAnswers.textContent =
        wrong;

    percentage.textContent =
        `${percentageValue}%`;


    /* Result message */

    if (percentageValue === 100) {

        resultMessage.textContent =
            "Perfect score! Outstanding work! 🌟";

    } else if (percentageValue >= 80) {

        resultMessage.textContent =
            "Excellent performance! Keep it up! 🎉";

    } else if (percentageValue >= 60) {

        resultMessage.textContent =
            "Good job! You have a strong understanding. 👍";

    } else if (percentageValue >= 40) {

        resultMessage.textContent =
            "Nice attempt! Keep practicing and improve. 💪";

    } else {

        resultMessage.textContent =
            "Keep learning and try the quiz again! 📚";

    }

}


/* =========================================
   RESTART QUIZ
========================================= */

restartButton.addEventListener(
    "click",
    () => {

        currentQuestion = 0;

        score = 0;

        progressBar.style.width = "0%";

        currentScore.textContent = "0";

        resultScreen.classList.remove("active");

        quizScreen.classList.remove("active");

        startScreen.classList.add("active");

    }
);