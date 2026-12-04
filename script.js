function showPage(pageName) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.style.display = "none";
    });

    document.getElementById(pageName).style.display = "block";
}

// Registration
function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("fitUser", JSON.stringify(user));

    alert("Registration Successful!");
    showPage("login");
}

// Login
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let savedUser = JSON.parse(localStorage.getItem("fitUser"));

    if (savedUser &&
        savedUser.email === email &&
        savedUser.password === password) {

        alert("Login Successful!");
        showPage("tracker");

    } else {
        alert("Invalid Email or Password!");
    }
}

// Fitness tracker
let steps = 0;
let minutes = 0;
let water = 0;

function addSteps() {
    steps += 1000;
    document.getElementById("steps").innerText = steps;
}

function addMinutes() {
    minutes += 10;
    document.getElementById("minutes").innerText = minutes;
}

function addWater() {
    water += 1;
    document.getElementById("water").innerText = water;
}

function resetTracker() {
    steps = 0;
    minutes = 0;
    water = 0;

    document.getElementById("steps").innerText = 0;
    document.getElementById("minutes").innerText = 0;
    document.getElementById("water").innerText = 0;
}