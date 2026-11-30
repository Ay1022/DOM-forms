// Task 7: checkEmail (Medium)
// Validate an email address.
//
// - Empty: "Email is required".
// - No "@" or no ".": "Enter a valid email".
// - Correct: show "Subscribed" in #success and empty the form with reset().
//
// Expected result:
// "sara": "Enter a valid email".
// "sara@mail.com": "Subscribed" and an empty input.

// your code
const form = document.getElementById("form")
const email = document.getElementById("email")
const error = document.getElementById("error")
const success = document.getElementById("success")

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!email.value.trim()) {
        error.textContent = "Email is required";
        success.textContent = "";
    }
    else if (
        !email.value.includes("@") ||
        !email.value.includes(".")
    ) {
        error.textContent = "Enter a valid email";
        success.textContent = "";
    }
    else {
        error.textContent = "";
        success.textContent = "Subscribed";
        form.reset();
    }
});