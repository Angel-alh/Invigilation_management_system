// SHOW SIGNUP
function showSignup() {

    document.getElementById("loginForm")
        .classList.add("hidden");

    document.getElementById("signupForm")
        .classList.remove("hidden");
}

// SHOW LOGIN
function showLogin() {

    document.getElementById("signupForm")
        .classList.add("hidden");

    document.getElementById("loginForm")
        .classList.remove("hidden");
}

// SIGNUP
function signupUser() {

    let name = document.getElementById("signupName").value;

    let email = document.getElementById("signupEmail").value;

    let password = document.getElementById("signupPassword").value;

    let role = document.getElementById("signupRole").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({
        name,
        email,
        password,
        role
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account Created Successfully!");

    showLogin();
}

// LOGIN
function loginUser() {

    let email = document.getElementById("loginEmail").value;

    let password = document.getElementById("loginPassword").value;

    let role = document.getElementById("loginRole").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u =>
        u.email === email &&
        u.password === password &&
        u.role === role
    );

    if(user) {

        alert("Login Successful");

        // REDIRECT BY ROLE
        if(role === "examofficer") {

            window.location.href = "index.html";
        }
        else {

            window.location.href = "index1.html";
        }
    }
    else {

        alert("Invalid Credentials");
    }
}