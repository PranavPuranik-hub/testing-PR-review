// ==============================
// Select HTML Elements
// ==============================

const problemInput = document.getElementById("problemInput");
const helpChoice = document.getElementById("helpChoice");
const solutionBox = document.getElementById("solutionBox");

const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const helpBtn = document.getElementById("helpBtn");
const questionBtn = document.getElementById("questionBtn");
const questionBtn = document.getElementById("questionBtn");

// Stores the currently selected problem
let currentProblem = null;

// ==============================
// Search Button
// ==============================

searchBtn.addEventListener("click", searchProblem);

async function searchProblem() {

    // Get selected radio button
    const selectedRadio = document.querySelector(
        'input[name="datatype"]:checked'
    );

    if (!selectedRadio) {
        alert("Please select a Data Structure.");
        return;
    }

    // Read input
    const userInput = problemInput.value.trim().toLowerCase();

    if (userInput === "") {
        alert("Please enter a problem name or number.");
        return;
    }

    // Build JSON filename
    const selectedTopic = selectedRadio.value;

    const filePath = `data/${selectedTopic}.json`;

    try {

        // Read JSON file
        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error("Unable to load JSON.");
        }

        // Convert JSON
        const problems = await response.json();

        currentProblem = null;

        // Search
        for (let i = 0; i < problems.length; i++) {

            const title = problems[i].title.toLowerCase().trim();

            const number = problems[i].number.toString();

            if (
                title === userInput ||
                number === userInput
            ) {

                currentProblem = problems[i];
                break;

            }

        }

        if (!currentProblem) {

            solutionBox.innerHTML =
                "Problem not found.<br><br>We will add it soon.";

            return;
        }

        displaySolution();

    }

    catch (error) {

        solutionBox.innerHTML =
            "Error loading JSON.";

        console.log(error);

    }

}

// ==============================
// Display Solution
// ==============================

function displaySolution() {

    if (!currentProblem)
        return;

    const option = helpChoice.value;

    switch (option) {

        case "explanation":

            solutionBox.innerHTML =
                currentProblem.explanation;

            break;

        case "hint":

            solutionBox.innerHTML =
                currentProblem.hint;

            break;

        case "thinking":

            solutionBox.innerHTML =
                currentProblem.thinking;

            break;

        case "approach":

            solutionBox.innerHTML =
                currentProblem.approach;

            break;

        case "code":

            solutionBox.innerHTML =
                `<pre>${currentProblem.code}</pre>`;

            break;

        default:

            solutionBox.innerHTML =
                "No information available.";

    }

}

// ==============================
// Dropdown Changed
// ==============================

helpChoice.addEventListener("change", function () {

    if (currentProblem) {

        displaySolution();

    }

});

// ==============================
// More Help Button
// ==============================

helpBtn.addEventListener("click", function () {

    if (!currentProblem) {

        alert("Search a problem first.");

        return;

    }

    solutionBox.innerHTML +=
        "<br><br><strong>Extra Tip:</strong><br>" +
        currentProblem.extraHelp;

});

// ==============================
// More Questions
// ==============================

questionBtn.addEventListener("click", function () {

    if (!currentProblem) {

        alert("Search a problem first.");

        return;

    }

    let html = "<h3>Related Questions</h3><br>";

    currentProblem.moreQuestions.forEach(function (question) {

        html += "• " + question + "<br>";

    });

    solutionBox.innerHTML = html;

});

// ==============================
// Reset
// ==============================

resetBtn.addEventListener("click", function () {

    // Clear Input
    problemInput.value = "";

    // Reset Dropdown
    helpChoice.selectedIndex = 0;

    // Clear Radio Buttons
    document.querySelectorAll(
        'input[name="datatype"]'
    ).forEach(function (radio) {

        radio.checked = false;

    });

    // Clear Output

    solutionBox.innerHTML =
        "Select a topic and search a problem.";

    currentProblem = null;

});