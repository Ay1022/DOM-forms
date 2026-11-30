// Task 10: selectCheckbox (Medium)
// Validate a select and a checkbox.
//
// - No city chosen: "Choose a city" in #city-error.
// - Box not ticked: "Accept the terms" in #terms-error.
// - Both correct: show "Registered in " and the city value in #success.
//
// Expected result:
// Submit untouched: two errors.
// Choose Sohar, tick the box: "Registered in Sohar".

// your code
const form =document.getElementById("form")
const citySelect = document.getElementById("city")
const cityError = document.getElementById("city-error")
const termsChecked = document.getElementById("terms")
const termsError = document.getElementById("terms-error")
const success = document.getElementById("success")

form.addEventListener("submit",(e)=>{
    e.preventDefault();

    if (!citySelect.value){
        cityError.textContent ="Choose a city"
    }
    if (!termsChecked.checked){
        termsError.textContent ="Accept the terms"
    }
    if (citySelect.value && termsChecked.checked){
        cityError.textContent =""
        termsError.textContent =""
        success.textContent=`Registred in ${citySelect.value}`

    }
})