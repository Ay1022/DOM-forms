// Task 2: emptyCheck (Easy)
// Greet the user, or ask for the name when the input is empty.
//
// - Use trim() on the value.
// - Empty value: "Please type your name".
// - Otherwise: "Hello, " and the name.
//
// Expected result:
// Only spaces and click: "Please type your name".
// "  Omar  " and click: "Hello, Omar".

// your code
const input = document.getElementById("name")
const btn = document.getElementById("greet")
const message = document.getElementById("message")

btn.addEventListener("click", ()=>{
    const name = input.value.trim()
    if (!name ) {
        message.classList.add("error")
        message.textContent = "Please type your name"
    }
    else{
        message.classList.add("success")
        message.classList.remove("error")
        message.textContent = `Hello, ${name}`
        

    }
})