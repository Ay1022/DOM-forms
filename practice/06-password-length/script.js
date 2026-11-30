// Task 6: passwordLength (Medium)
// Check that the password is long enough.
//
// - Empty: "Password is required".
// - Shorter than 8 characters: "Use at least 8 characters".
// - Wrong password: add the class "invalid" to the input. Correct: remove it.
// - Correct: show "Password accepted" in #success.
//
// Expected result:
// "cat": red message and red input border.
// "sunflower1": only "Password accepted".

// your code
const form = document.getElementById("form")
const password = document.getElementById("password")
const error = document.getElementById("error")
const success = document.getElementById("success")

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    if (!password.value.trim()){
        error.textContent = "Password is required"
        password.classList.add("invalid")
    }
    else if(password.value.length < 8) {
        error.textContent = "Use at least 8 characters"
        password.classList.add("invalid")
    }
    else{
        error.textContent=""
        success.textContent = "Password accepted"
         password.classList.remove("invalid")
        error.classList.remove("error")
    }
})

