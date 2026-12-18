
var currentStudent = {
    name: "",
    roll: ""
};

var submitted = false;

// Default Questions
var defaultQuestions = [
    {
        question: "Which language is used for web page structure?",
        options: ["HTML", "Python", "Java"],
        answer: "HTML"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["C++", "CSS", "SQL"],
        answer: "CSS"
    },
    {
        question: "Which language makes web pages interactive?",
        options: ["Java", "JavaScript", "HTML"],
        answer: "JavaScript"
    }
];

// Load saved questions
function getQuestions() {
    return JSON.parse(localStorage.getItem("quizQuestions"))
        || defaultQuestions;
}

// Hide all pages
function hideAll() {
    document.getElementById("home").style.display = "none";
    document.getElementById("admin").style.display = "none";
    document.getElementById("student").style.display = "none";
    document.getElementById("quiz").style.display = "none";
    document.getElementById("adminDashboard").style.display = "none";
}

// Show Admin Login
function showAdmin() {
    hideAll();
    document.getElementById("admin").style.display = "block";
}

// Show Student Login
function showStudent() {
    hideAll();
    document.getElementById("student").style.display = "block";
}

// Admin Login
function adminLogin() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
        hideAll();
        document.getElementById("adminDashboard").style.display = "block";
        showResults();
    } else {
        document.getElementById("message").innerHTML =
            "Invalid Username or Password!";
    }
}

// Add New Question
function addQuestion() {
    var question = document.getElementById("newQuestion").value.trim();
    var option1 = document.getElementById("option1").value.trim();
    var option2 = document.getElementById("option2").value.trim();
    var option3 = document.getElementById("option3").value.trim();
    var answer = document.getElementById("correctAnswer").value.trim();

    if (question === "" || option1 === "" ||
        option2 === "" || option3 === "" || answer === "") {
        document.getElementById("adminMessage").innerHTML =
            "Please fill all the fields.";
        return;
    }

    var options = [option1, option2, option3];

    if (!options.includes(answer)) {
        document.getElementById("adminMessage").innerHTML =
            "Correct answer must match one of the options.";
        return;
    }

    var questions = getQuestions();

    questions.push({
        question: question,
        options: options,
        answer: answer
    });

    localStorage.setItem("quizQuestions", JSON.stringify(questions));

    document.getElementById("adminMessage").innerHTML =
        "Question added successfully!";

    document.getElementById("newQuestion").value = "";
    document.getElementById("option1").value = "";
    document.getElementById("option2").value = "";
    document.getElementById("option3").value = "";
    document.getElementById("correctAnswer").value = "";
}

// Student Login
function studentLogin() {
    var name = document.getElementById("studentName").value.trim();
    var roll = document.getElementById("rollNumber").value.trim();

    if (name === "" || roll === "") {
        document.getElementById("studentMessage").innerHTML =
            "Please enter your name and roll number.";
        return;
    }

    currentStudent.name = name;
    currentStudent.roll = roll;
    submitted = false;

    hideAll();

    document.getElementById("quiz").style.display = "block";
    document.getElementById("welcomeStudent").innerHTML =
        "Welcome " + name + "! Roll Number: " + roll;

    document.getElementById("result").innerHTML = "";
    document.getElementById("submitBtn").disabled = false;

    displayQuestions();
}

// Display Questions
function displayQuestions() {
    var questions = getQuestions();
    var area = document.getElementById("questionsArea");

    area.innerHTML = "";

    questions.forEach(function(item, index) {
        var heading = document.createElement("h3");
        heading.textContent = (index + 1) + ". " + item.question;
        area.appendChild(heading);

        var select = document.createElement("select");
        select.id = "answer" + index;

        var firstOption = document.createElement("option");
        firstOption.value = "";
        firstOption.textContent = "Select Answer";
        select.appendChild(firstOption);

        item.options.forEach(function(option) {
            var choice = document.createElement("option");
            choice.value = option;
            choice.textContent = option;
            select.appendChild(choice);
        });

        area.appendChild(select);
        area.appendChild(document.createElement("br"));
        area.appendChild(document.createElement("br"));
    });
}

// Submit Quiz
function submitQuiz() {
    if (submitted) {
        return;
    }

    var questions = getQuestions();
    var score = 0;

    questions.forEach(function(item, index) {
        var selected = document.getElementById("answer" + index).value;

        if (selected === item.answer) {
            score++;
        }
    });

    var results = JSON.parse(localStorage.getItem("quizResults")) || [];

    results.push({
        name: currentStudent.name,
        roll: currentStudent.roll,
        marks: score
    });

    localStorage.setItem("quizResults", JSON.stringify(results));

    submitted = true;
    document.getElementById("submitBtn").disabled = true;

    document.getElementById("result").innerHTML =
        "Quiz Submitted! Your Marks: " + score + " / " + questions.length;
}

// Show Student Results
function showResults() {
    var results = JSON.parse(localStorage.getItem("quizResults")) || [];
    var table = document.getElementById("resultsTable");

    table.innerHTML = "";

    if (results.length === 0) {
        document.getElementById("noResults").innerHTML =
            "No student results available yet.";
        return;
    }

    document.getElementById("noResults").innerHTML = "";

    results.forEach(function(student) {
        var row = table.insertRow();

        row.insertCell(0).textContent = student.name;
        row.insertCell(1).textContent = student.roll;
        row.insertCell(2).textContent = student.marks;
    });
}

// Back to Home
function goHome() {
    hideAll();
    document.getElementById("home").style.display = "block";
}


