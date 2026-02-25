//refernce each dynamic html element
//cosnt values cannot change
//let values can change
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const submitFormBut = document.getElementById("submitFormBut");
const output = document.getElementById("output")

//button setup - a listener listen for an action and then calls a function
submitFormBut.addEventListener("click", vote);

//function is a block of code that is reusable
function vote() {
    //check button click
    console.log("clicked");

    //get the values from the form boxes and store in local variable
    let name = nameInput.value;
    let age = ageInput.value;

    //logging messages to the console for testing
    console.log(name + " " + age);

    //output data to the div output
    output.textContent = `${name} and ${age} years old.`
}