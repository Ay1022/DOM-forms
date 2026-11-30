// Task 8: contactForm (Medium)
// Validate two fields, each with its own error.
//
// - Empty name: "Name is required" in #name-error.
// - Message shorter than 10 characters: "Message is too short" in #message-error.
// - Check both fields on every submit.
// - Both correct: show "Message sent" in #success and reset the form.
//
// Expected result:
// Submit empty: two errors.
// Correct data: no errors, "Message sent", empty fields.

// your code
const form = document.getElementById("form")
const name = document.getElementById("name")
const message = document.getElementById("text")

const nameError = document.getElementById("name-error")
const messageError = document.getElementById("message-error")
const success = document.getElementById("success")

form.addEventListener("submit",(e)=>{
    e.preventDefault()

    nameError.textContent=""
    messageError.textContent=""
    success.textContent="";

    let isValid = true;

    if(!name.value.trim()){
        nameError.textContent = "Name is required";
        isValid = false;

    }
    if(message.value.trim().length < 10){
        messageError.textContent = "Message is too short";
        isValid = false
    }
    if (isValid){
        success.textContent = "Message sent";
        form.reset()
    }
    
})