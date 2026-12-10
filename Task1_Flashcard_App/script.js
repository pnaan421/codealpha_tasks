
// Load saved flashcards, or use the five default cards
const defaultFlashcards = [
    {
        question: "What does HTML stand for?",
        answer: "HyperText Markup Language"
    },
    {
        question: "What does CSS stand for?",
        answer: "Cascading Style Sheets"
    },
    {
        question: "What is JavaScript used for?",
        answer: "Adding interactivity and functionality to websites"
    },
    {
        question: "What does CPU stand for?",
        answer: "Central Processing Unit"
    },
    {
        question: "What is a variable in programming?",
        answer: "A named place used to store data"
    }
];

let flashcards = JSON.parse(localStorage.getItem("flashcards")) || defaultFlashcards;

let currentCard = 0;
let editingIndex = null;

// Find HTML elements
const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answer");
const cardNumberElement = document.getElementById("card-number");

const showAnswerButton = document.getElementById("show-answer");
const nextButton = document.getElementById("next");
const previousButton = document.getElementById("previous");

// Form elements (we will add these to HTML)
const questionInput = document.getElementById("new-question");
const answerInput = document.getElementById("new-answer");
const saveButton = document.getElementById("save-card");
const cancelButton = document.getElementById("cancel-edit");

// Display the current flashcard
function displayCard() {
    if (flashcards.length === 0) {
        questionElement.textContent = "No flashcards yet. Add one below!";
        answerElement.textContent = "";
        cardNumberElement.textContent = "No cards";
        answerElement.classList.add("hidden");
        return;
    }

    questionElement.textContent = flashcards[currentCard].question;
    answerElement.textContent = flashcards[currentCard].answer;

    cardNumberElement.textContent =
        `Card ${currentCard + 1} of ${flashcards.length}`;

    answerElement.classList.add("hidden");

    displayManageButtons();
}

// Save flashcards to browser storage
function saveFlashcards() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

// Show the answer
showAnswerButton.addEventListener("click", function() {
    answerElement.classList.remove("hidden");
});

// Next card
nextButton.addEventListener("click", function() {
    if (currentCard < flashcards.length - 1) {
        currentCard++;
        displayCard();
    }
});

// Previous card
previousButton.addEventListener("click", function() {
    if (currentCard > 0) {
        currentCard--;
        displayCard();
    }
});

// Add or update a flashcard
saveButton.addEventListener("click", function() {
    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both a question and an answer.");
        return;
    }

    if (editingIndex === null) {
        flashcards.push({ question, answer });
        currentCard = flashcards.length - 1;
    } else {
        flashcards[editingIndex] = { question, answer };
        currentCard = editingIndex;
        editingIndex = null;
        saveButton.textContent = "Add Flashcard";
    }

    saveFlashcards();
    questionInput.value = "";
    answerInput.value = "";
    displayCard();
});

// Edit the current flashcard
function editCard() {
    if (flashcards.length === 0) return;

    editingIndex = currentCard;

    questionInput.value = flashcards[currentCard].question;
    answerInput.value = flashcards[currentCard].answer;

    saveButton.textContent = "Update Flashcard";
}

// Delete the current flashcard
function deleteCard() {
    if (flashcards.length === 0) return;

    if (confirm("Are you sure you want to delete this flashcard?")) {
        flashcards.splice(currentCard, 1);

        if (currentCard >= flashcards.length) {
            currentCard = Math.max(0, flashcards.length - 1);
        }

        editingIndex = null;
        saveButton.textContent = "Add Flashcard";

        saveFlashcards();
        displayCard();
    }
}

// Add Edit and Delete buttons to the page
function displayManageButtons() {
    let manageButtons = document.getElementById("manage-buttons");

    if (!manageButtons) return;

    manageButtons.innerHTML = "";

    if (flashcards.length === 0) return;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit Card";
    editButton.addEventListener("click", editCard);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Card";
    deleteButton.addEventListener("click", deleteCard);

    manageButtons.appendChild(editButton);
    manageButtons.appendChild(deleteButton);
}

// Cancel editing
cancelButton.addEventListener("click", function() {
    editingIndex = null;
    questionInput.value = "";
    answerInput.value = "";
    saveButton.textContent = "Add Flashcard";
});

// Display the first card
displayCard();
