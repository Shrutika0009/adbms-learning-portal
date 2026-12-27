
/* =========================================
   ADBMS LEARNING PORTAL
   DATA VAULT MODELING & HTPA
   COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   1. GET HTML ELEMENTS
========================================= */

const welcomeScreen = document.getElementById("welcomeScreen");
const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");

const loginForm = document.getElementById("loginForm");

const userNameInput = document.getElementById("userName");
const userEmailInput = document.getElementById("userEmail");
const userPasswordInput = document.getElementById("userPassword");

const displayName = document.getElementById("displayName");
const welcomeName = document.getElementById("welcomeName");
const userAvatar = document.getElementById("userAvatar");

const backWelcome = document.getElementById("backWelcome");
const logoutButton = document.getElementById("logoutButton");

const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");

const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");

const completedCount = document.getElementById("completedCount");


/* =========================================
   2. WELCOME PAGE
========================================= */

welcomeScreen.addEventListener("click", function () {

    welcomeScreen.classList.remove("active");
    loginScreen.classList.add("active");

});


/* =========================================
   3. BACK TO WELCOME PAGE
========================================= */

backWelcome.addEventListener("click", function () {

    loginScreen.classList.remove("active");
    welcomeScreen.classList.add("active");

});


/* =========================================
   4. LOGIN FUNCTIONALITY
========================================= */

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = userNameInput.value.trim();
    const email = userEmailInput.value.trim();
    const password = userPasswordInput.value.trim();

    if (name === "" || email === "" || password === "") {

        alert("Please fill in all the fields.");
        return;

    }

    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");
        return;

    }

    // Display user's name
    displayName.textContent = name;
    welcomeName.textContent = name;

    // Display first letter in avatar
    userAvatar.textContent = name.charAt(0).toUpperCase();

    // Save demo login session
    sessionStorage.setItem("userName", name);
    sessionStorage.setItem("userEmail", email);
    sessionStorage.setItem("isLoggedIn", "true");

    // Open dashboard
    welcomeScreen.classList.remove("active");
    loginScreen.classList.remove("active");
    appScreen.classList.add("active");

    showPage("dashboard");

    // Clear password field
    userPasswordInput.value = "";

});


/* =========================================
   5. SHOW SELECTED PAGE
========================================= */

function showPage(pageId) {

    // Hide all pages
    pages.forEach(function (page) {

        page.classList.remove("active");

    });

    // Remove active class from navigation
    navItems.forEach(function (item) {

        item.classList.remove("active");

    });

    // Display selected page
    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) {
        return;
    }

    selectedPage.classList.add("active");

    // Highlight selected navigation item
    const selectedNav = document.querySelector(
        '.nav-item[data-page="' + pageId + '"]'
    );

    if (selectedNav) {

        selectedNav.classList.add("active");

    }

    // Close mobile sidebar
    sidebar.classList.remove("open");

    // Scroll content to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Load quiz when quiz page opens
    if (pageId === "quiz" && !quizFinished) {

        loadQuestion();

    }

}


/* =========================================
   6. SIDEBAR NAVIGATION
========================================= */

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        const pageId = this.getAttribute("data-page");

        showPage(pageId);

    });

});


/* =========================================
   7. DASHBOARD CARD NAVIGATION
========================================= */

const dashboardButtons = document.querySelectorAll("[data-go]");

dashboardButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const pageId = this.getAttribute("data-go");

        showPage(pageId);

    });

});


/* =========================================
   8. MOBILE SIDEBAR TOGGLE
========================================= */

sidebarToggle.addEventListener("click", function () {

    sidebar.classList.toggle("open");

    const isOpen = sidebar.classList.contains("open");

    sidebarToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

});


/* =========================================
   9. LOGOUT FUNCTIONALITY
========================================= */

logoutButton.addEventListener("click", function () {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {

        // Clear login session
        sessionStorage.removeItem("userName");
        sessionStorage.removeItem("userEmail");
        sessionStorage.removeItem("isLoggedIn");

        // Close application
        appScreen.classList.remove("active");

        // Open welcome page
        welcomeScreen.classList.add("active");

        // Reset login form
        loginForm.reset();

        // Reset displayed user information
        displayName.textContent = "Student";
        welcomeName.textContent = "Student";
        userAvatar.textContent = "U";

        // Show dashboard next time after login
        showPage("dashboard");

        alert("You have successfully logged out.");

    }

});


/* =========================================
   10. TOPIC COMPLETION
========================================= */

const completionButtons = document.querySelectorAll("[data-complete]");

let completedTopics = JSON.parse(
    localStorage.getItem("completedTopics") || "[]"
);


function updateCompletedCount() {

    completedCount.textContent = completedTopics.length;

}


function updateCompletionButtons() {

    completionButtons.forEach(function (button) {

        const topic = button.getAttribute("data-complete");

        if (completedTopics.includes(topic)) {

            button.textContent = "✓ Completed";
            button.classList.add("completed");

        } else {

            button.textContent = "✓ Mark as Completed";
            button.classList.remove("completed");

        }

    });

}


completionButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const topic = this.getAttribute("data-complete");

        if (completedTopics.includes(topic)) {

            alert("You have already completed this topic.");

            return;

        }

        completedTopics.push(topic);

        localStorage.setItem(
            "completedTopics",
            JSON.stringify(completedTopics)
        );

        updateCompletedCount();
        updateCompletionButtons();

        alert("Congratulations! Topic marked as completed.");

    });

});


/* =========================================
   11. QUIZ QUESTIONS
========================================= */

const quizQuestions = [

    {
        question: "What is the main purpose of a Hub?",

        options: [
            "Store business keys",
            "Store relationships",
            "Store reports",
            "Store images"
        ],

        answer: 0,

        explanation:
            "A Hub stores unique business keys that identify business entities."
    },


    {
        question: "Which component represents relationships between Hubs?",

        options: [
            "Satellite",
            "Link",
            "Staging",
            "Report"
        ],

        answer: 1,

        explanation:
            "A Link represents relationships between two or more Hubs."
    },


    {
        question: "Which component stores descriptive attributes and history?",

        options: [
            "Hub",
            "Link",
            "Satellite",
            "Source"
        ],

        answer: 2,

        explanation:
            "A Satellite stores descriptive attributes and historical changes."
    },


    {
        question: "What does a Business Key identify?",

        options: [
            "A business entity",
            "A report",
            "A database server",
            "A programming language"
        ],

        answer: 0,

        explanation:
            "A Business Key uniquely identifies a business entity."
    },


    {
        question: "What is one major advantage of Data Vault Modeling?",

        options: [
            "It removes all historical data",
            "It supports scalability and flexibility",
            "It stores only images",
            "It does not support data integration"
        ],

        answer: 1,

        explanation:
            "Data Vault Modeling supports scalability, flexibility and historical tracking."
    }

];


/* =========================================
   12. GET QUIZ ELEMENTS
========================================= */

const questionNumber = document.getElementById("questionNumber");
const quizScore = document.getElementById("quizScore");
const quizProgress = document.getElementById("quizProgress");

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const answerFeedback = document.getElementById("answerFeedback");

const nextQuestion = document.getElementById("nextQuestion");

const quizResult = document.getElementById("quizResult");
const finalScore = document.getElementById("finalScore");

const restartQuiz = document.getElementById("restartQuiz");


/* =========================================
   13. QUIZ VARIABLES
========================================= */

let currentQuestion = 0;
let score = 0;
let answerSelected = false;
let quizFinished = false;


/* =========================================
   14. LOAD QUIZ QUESTION
========================================= */

function loadQuestion() {

    if (currentQuestion >= quizQuestions.length) {

        finishQuiz();
        return;

    }

    answerSelected = false;

    const currentQuiz = quizQuestions[currentQuestion];

    questionNumber.textContent =
        "Question " + (currentQuestion + 1) +
        " of " + quizQuestions.length;

    quizScore.textContent = "Score: " + score;

    quizProgress.style.width =
        ((currentQuestion / quizQuestions.length) * 100) + "%";

    questionText.textContent = currentQuiz.question;

    answerOptions.innerHTML = "";

    answerFeedback.textContent = "";

    nextQuestion.disabled = true;

    nextQuestion.style.display = "inline-block";

    questionText.style.display = "block";
    answerOptions.style.display = "grid";

    quizResult.classList.add("hidden");

    currentQuiz.options.forEach(function (option, index) {

        const button = document.createElement("button");

        button.className = "option-btn";

        button.textContent = option;

        button.addEventListener("click", function () {

            checkAnswer(index, button);

        });

        answerOptions.appendChild(button);

    });

}


/* =========================================
   15. CHECK QUIZ ANSWER
========================================= */

function checkAnswer(selectedAnswer, selectedButton) {

    if (answerSelected) {
        return;
    }

    answerSelected = true;

    const currentQuiz = quizQuestions[currentQuestion];

    const optionButtons = document.querySelectorAll(".option-btn");

    optionButtons.forEach(function (button) {

        button.disabled = true;

    });


    if (selectedAnswer === currentQuiz.answer) {

        score++;

        selectedButton.classList.add("correct");

        answerFeedback.textContent =
            "✓ Correct Answer! " + currentQuiz.explanation;

        answerFeedback.style.color = "#16844e";

    } else {

        selectedButton.classList.add("wrong");

        optionButtons[currentQuiz.answer].classList.add("correct");

        answerFeedback.textContent =
            "✗ Incorrect Answer. " + currentQuiz.explanation;

        answerFeedback.style.color = "#d34a4a";

    }


    quizScore.textContent = "Score: " + score;

    nextQuestion.disabled = false;

    if (currentQuestion === quizQuestions.length - 1) {

        nextQuestion.textContent = "View Result";

    } else {

        nextQuestion.textContent = "Next Question →";

    }

}


/* =========================================
   16. NEXT QUESTION
========================================= */

nextQuestion.addEventListener("click", function () {

    if (!answerSelected) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {

        loadQuestion();

    } else {

        finishQuiz();

    }

});


/* =========================================
   17. FINISH QUIZ
========================================= */

function finishQuiz() {

    quizFinished = true;

    questionText.style.display = "none";

    answerOptions.style.display = "none";

    answerFeedback.style.display = "none";

    nextQuestion.style.display = "none";

    questionNumber.style.display = "none";

    quizProgress.style.width = "100%";

    quizResult.classList.remove("hidden");

    finalScore.textContent =
        score + " / " + quizQuestions.length;

    quizScore.textContent = "Final Score: " + score;

}


/* =========================================
   18. RESTART QUIZ
========================================= */

restartQuiz.addEventListener("click", function () {

    currentQuestion = 0;

    score = 0;

    answerSelected = false;

    quizFinished = false;

    questionNumber.style.display = "inline";

    answerFeedback.style.display = "block";

    questionText.style.display = "block";

    answerOptions.style.display = "grid";

    nextQuestion.style.display = "inline-block";

    quizResult.classList.add("hidden");

    nextQuestion.textContent = "Next Question →";

    loadQuestion();

});


/* =========================================
   19. FEEDBACK FORM
========================================= */

const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("feedbackName").value.trim();

    const rating = document.getElementById("feedbackRating").value;

    const message = document.getElementById("feedbackMessage").value.trim();

    if (!name || !rating || !message) {

        alert("Please fill in all feedback fields.");

        return;

    }

    alert(
        "Thank you, " + name +
        "! Your feedback has been received in this demo."
    );

    feedbackForm.reset();

});


/* =========================================
   20. RESTORE LOGIN SESSION
========================================= */

function restoreLoginSession() {

    const isLoggedIn = sessionStorage.getItem("isLoggedIn");

    const savedName = sessionStorage.getItem("userName");

    if (isLoggedIn === "true" && savedName) {

        displayName.textContent = savedName;

        welcomeName.textContent = savedName;

        userAvatar.textContent = savedName.charAt(0).toUpperCase();

        welcomeScreen.classList.remove("active");

        loginScreen.classList.remove("active");

        appScreen.classList.add("active");

        showPage("dashboard");

    } else {

        welcomeScreen.classList.add("active");

        loginScreen.classList.remove("active");

        appScreen.classList.remove("active");

    }

}


/* =========================================
   21. INITIALIZE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    updateCompletedCount();

    updateCompletionButtons();

    restoreLoginSession();

});
