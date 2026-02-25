const questionOutput = document.getElementById("questionOutput");
const optionsContainer = document.getElementById("optionsContainer");
const resultOutput = document.getElementById("resultOutput");

const questions = [{ q: "What is the capital of France?", options: ["Paris", "London", "Berlin", "Madrid"], answer: "Paris" },
{ q: "What is the largest planet in our solar system?", options: ["Earth", "Mars", "Jupiter", "Saturn"], answer: "Jupiter" },
{ q: "Who wrote 'To Kill a Mockingbird'?", options: ["Harper Lee", "Mark Twain", "Ernest Hemingway", "F. Scott Fitzgerald"], answer: "Harper Lee" }
];

let currentQuestionIndex = 0;
let score = 0;
loadQuestion();

function loadQuestion() {
    // Grab the current question from our list
    const currentQuestion = questions[currentQuestionIndex];

    // Show the question text on the page
    questionOutput.textContent = currentQuestion.q;

    // Wipe out the old answer buttons
    optionsContainer.innerHTML = "";

    // Loop through each answer option and make a clickable button for it
    currentQuestion.options.forEach(option => {
        const button = document.createElement("button"); // Create a button
        button.textContent = option;                     // Label it with the answer
        button.onclick = () => checkAnswer(option);      // Check if it's right when clicked
        optionsContainer.appendChild(button);            // Add it to the page
    });
}

function hideButtons() {
    optionsContainer.innerHTML = ""; // Clear the options container to hide buttons
}

//check to see if the selected answer is correct and show the result
function checkAnswer(selectedOption) {
    hideButtons(); // Hide the buttons immediately after an answer is selected to prevent multiple clicks
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedOption === currentQuestion.answer) {
        resultOutput.innerHTML = `Correct! <br>Your score: ${score}/${currentQuestionIndex + 1}`;
        score++; // Increment the score for a correct answer
    } else {
        resultOutput.innerHTML = `Incorrect. The correct answer is ${currentQuestion.answer}.<br>Your score: ${score}/${currentQuestionIndex + 1}`;
    }
    // Move to the next question after a short delay of 2 seconds to allow the user to see the result
    setTimeout(() => {
        currentQuestionIndex++; // increment the question index to move to the next question

        //check to see if there are more questions to load, if so load the next question, otherwise show quiz completed message
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
            resultOutput.textContent = ""; // Clear the result for the next question
        } else {
            questionOutput.textContent = "Quiz completed!";
            optionsContainer.innerHTML = ""; // Clear button options
            resultOutput.textContent = ""; // Clear the result output
        }
    }, 2000); // 2000 milliseconds = 2 seconds
}