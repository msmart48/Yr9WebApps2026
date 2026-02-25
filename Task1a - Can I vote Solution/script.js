console.log("Hello");

const nameInput = document.getElementById("nameInput");
const output = document.getElementById("output");
const submitBut = document.getElementById("submitBut");
const ageInput = document.getElementById("ageInput")
//event listener - listens for click and runs vote function
submitBut.addEventListener("click", vote);

function vote() {
    console.log("click");
    let name = nameInput.value
    let age = parseInt(ageInput.value)
    if (name == "" || isNaN(age)) {
        output.textContent = 'invalid input'
    }
    else{
        console.log(name)
        console.log(age)
        if (age >= 18) {
            //true
            output.textContent = `Hello ${name} and you are ${age} years and you can vote`;
        }
        else {
            //false
            output.textContent = `Hello ${name} and you are ${age} years old and to young to vote`;
        }
    }
}