// Task 9: ageRange (Medium)
// Only ages from 16 to 60 can join.
//
// - Empty: "Age is required".
// - Convert the value with Number().
// - Below 16 or above 60: "Age must be between 16 and 60".
// - Correct: show "Welcome" in #success.
//
// Expected result:
// 15: error. 16: "Welcome". 61: error.

// your code
const form =document.getElementById("form")
const input = document.getElementById("age")
const error = document.getElementById("error")
const success = document.getElementById("success")

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    const age = Number(input.value.trim())
    if (!age ){
        error.textContent = "Age is required"
    }
    else if ( age < 16 || age > 60){
        error.textContent = "Age must be between 16 and 60"
        success.textContent=""
    }
    else{
        error.textContent=""
        success.textContent="Welcome"
    }
})
