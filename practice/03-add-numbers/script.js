// Task 3: addNumbers (Easy)
// Show the sum of two inputs.
//
// - Convert both values with Number().
//
// Expected result:
// 5 and 10, then click: "Total: 15".

// your code
const firstInput = document.getElementById("first")
const secondInput = document.getElementById("second")
const btn = document.getElementById("add")
const message = document.getElementById("total")

btn.addEventListener("click",()=>{
   const num1 = +firstInput.value
   const num2 = +secondInput.value
   let total = num1 + num2
   message.textContent= `Total : ${total}`
})