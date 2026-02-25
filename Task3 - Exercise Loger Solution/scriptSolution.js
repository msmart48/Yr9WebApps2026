//refereces to each of the html elements, buttons, inputs and outputs with the ids
const exerciseInput = document.getElementById('exerciseInput');
const addExerciseBtn = document.getElementById('addExerciseBtn');
const durationInput = document.getElementById('durationInput');
const exerciseList = document.getElementById('exerciseList');
const totalDurationOutput = document.getElementById('totalDurationOutput');

// Add event listener to the button and run the addExercise function when the button is clicked
addExerciseBtn.addEventListener('click', addExercise);

//gloabl variables and can be accessed by all functions
let exercises = []; //create an array to store exercises as objects with name and duration properties
let minutes = 0; //create a variable to store total minutes of exercise

//On page load, call the function to load exercises from local storage so they appear on the page if there are any saved exercises
loadExercises();

//function to add an exercise to the list. This function will be called when the add exercise button is clicked. 
// It will get the values from the input fields, create an exercise object, add it to the exercises array and call the function to print the exercises.
function addExercise() {
    //get the values from the input fields using the value property and store them in variables. Also, parse the duration input to an integer using parseInt.
    const exerciseName = exerciseInput.value;
    const exerciseDuration = parseInt(durationInput.value);
    //create an object to store the exercise name and duration
    const exercise = {
        name: exerciseName,
        duration: exerciseDuration
    };
    //add the exercise object to the exercises array using push
    exercises.push(exercise);
    console.log(exercises); // test to see if the exercise is added to the array
    //save the exercises to local storage so they persist when we refresh the page
    saveExercises();

    printExercises(); //call the function to print the exercises

}

//clear the exercise list, reset minutes and loop through the exercises array to create a div for each exercise and add it to the exercise list.
// Also, add the duration of each exercise to the total minutes and update the total duration output.
//this function is reusable and will be called each time a new exercise is added or removed to update the exercise list and total duration on the page.
//  It will loop through the exercises array and create a div for each exercise, add a remove button to each exercise and update the total minutes of exercise.
function printExercises() {
    //clear the exercise list before printing so we don't end up with duplicate entries when we add or remove exercises
    exerciseList.innerHTML = '';
    //reset the total minutes before recalculating in our loop through the exercises array
    minutes = 0;
    //loop through the exercises array and create a div for each exercise
    exercises.forEach(exercise => {
        const exerciseDiv = document.createElement('div'); //create a div element to hold the exercise name and duration
        exerciseDiv.classList.add('box'); //add the box class to the div for styling
        exerciseDiv.textContent = `${exercise.name}: ${exercise.duration} minutes`; //set the text content of the div to the exercise name and duration
        exerciseList.appendChild(exerciseDiv); //add the exercise div to the exercise list div so it appears on the page
        //add a button to remove the exercise from the list
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';   //set the text content of the button to "Remove"
        //add an event listener to the remove button to remove the exercise from the list when clicked 
        // this is a subfunction attached to each exercise item- each button will remove the specific exercise it is associated with
        removeBtn.addEventListener('click', function () {
            //remove the exercise from the exercises array
            //filter the exercises array to remove the exercise that matches the name and duration of the exercise to be removed
            exercises = exercises.filter(e => e !== exercise);
            //reprint the exercise list to update the list and total duration
            printExercises();
            //save the updated exercises to local storage so they persist when we refresh the page
            saveExercises();
        });
        //add the remove button to the exercise div so it appears next to the exercise name and duration
        exerciseDiv.appendChild(removeBtn);

        //add the duration of each exercise to the total minutes
        minutes += exercise.duration;
    });
    //loop finished and we have the total minutes of exercise, so we can update the total duration output with the new total minutes
    //update the total duration output so we can see the total minutes of exercise on the page
    totalDurationOutput.textContent = minutes;
}

//function to load exercises from local storage when the page loads.
//  This function will be called when the page loads and will get the exercises from local storage, parse them back into an array of objects and call the function to print the exercises so they appear on the page.
function loadExercises() {
    //get the exercises from local storage and parse them back into an array of objects using JSON.parse
    const storedExercises = localStorage.getItem('exercises');
    if (storedExercises) {
        exercises = JSON.parse(storedExercises);
        printExercises(); //call the function to print the exercises so they appear on the page when we load the exercises from local storage
    }
}

function saveExercises() {
    //save the exercises array to local storage as a string using JSON.stringify
    localStorage.setItem('exercises', JSON.stringify(exercises));
}