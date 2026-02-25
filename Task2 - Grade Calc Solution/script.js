const grade = document.getElementById("grade");
const total = document.getElementById("total");
const output = document.getElementById("output");
const calcBut = document.getElementById("calcBut");

calcBut.addEventListener("click", calculate); //makes the button run function

function calculate() {
    // Get the values from the input fields
    let gradeInput = parseInt(grade.value);
    var totalInput = parseInt(total.value);
    if (gradeInput > totalInput) {
        output.innerText = "Grade cannot be higher than total.";
        return; // break code if grade is higher than total
    }
    if (isNaN(gradeInput) || isNaN(totalInput)) {
        output.innerText = "Please enter valid numbers for grade and total.";
        return; // break code if inputs are not numbers
    }
    //log to test
    console.log(gradeInput + " " + totalInput);
    let percentage = (gradeInput / totalInput) * 100; // Calculate the percentage

    if (percentage >= 85) {
        output.innerText = `Your grade is an A. You scored ${percentage}%`;
    } else if (percentage >= 70) {
        output.innerText = `Your grade is a B. You scored ${percentage}%`;
    } else if (percentage > 49) {
        output.innerText = `Your grade is a C. You scored ${percentage}%`;
    } else {
        output.innerText = `Your grade is an F. You scored ${percentage}%`;
    }

}


