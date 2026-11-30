// Task 11: signupForm (Medium)
// Validate a signup form with three fields.
//
// - Name: empty "Name is required", shorter than 2 "Name is too short".
// - Email: empty "Email is required", no "@" or "." "Enter a valid email".
// - Password: empty "Password is required", shorter than 8 "Use at least 8 characters".
// - Check all three fields on every submit. Write one check function per field.
// - All correct: show "Welcome, " and the name in #success, then reset the form.
//
// Expected result:
// Submit empty: three errors.
// Correct data: no errors, welcome message, empty fields.

// your code
const form = document.getElementById("form");

const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");

const success = document.getElementById("success");

function checkName() {
    if (!name.value.trim()) {
        nameError.textContent = "Name is required";
        return false;
    } else if (name.value.trim().length < 2) {
        nameError.textContent = "Name is too short";
        return false;
    }
    return true;
}

function checkEmail() {
    if (!email.value.trim()) {
        emailError.textContent = "Email is required";
        return false;
    } else if (!email.value.includes("@") || !email.value.includes(".")) {
        emailError.textContent = "Enter a valid email";
        return false;
    }
    return true;
}

function checkPassword() {
    if (!password.value) {
        passwordError.textContent = "Password is required";
        return false;
    } else if (password.value.length < 8) {
        passwordError.textContent = "Use at least 8 characters";
        return false;
    }
    return true;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    success.textContent = "";

    const nameValid = checkName();
    const emailValid = checkEmail();
    const passwordValid = checkPassword();

    if (nameValid && emailValid && passwordValid) {
        success.textContent = "Welcome, " + name.value;
        form.reset();
    }
});

 