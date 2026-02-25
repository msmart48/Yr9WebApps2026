const exerciseInput = document.getElementById('exerciseInput');
const addExerciseBtn = document.getElementById('addExerciseBtn');
const durationInput = document.getElementById('durationInput');
const exerciseList = document.getElementById('exerciseList');
const totalDurationOutput = document.getElementById('totalDurationOutput');

addExerciseBtn.addEventListener('click', addExercise);

//variables
let exercises = []; //create an array to store exercises
let totalMins = 0; //create a variable to store total duration

loadExercises(); //call the function to load exercises from local storage so they appear on the page if there are any saved exercises

function addExercise() {
    let exerciseName = exerciseInput.value;
    let duration = durationInput.value;

    //make an object to store the exercise and duration
    let exercise = {
        name: exerciseName,
        duration: duration
    }
    //add the exercise to the array - push means add to array
    exercises.push(exercise);
    printExercises(); //call the function to print the exercises
    saveExercises(); //call the function to save the exercises to local storage
}

function printExercises() {
    totalMins = 0; //reset total minutes to 0
    exerciseList.innerHTML = ''; //clear the list before printing    
    //start loop
    exercises.forEach(exercise => {
        let exerciseDiv = document.createElement('div');
        exerciseDiv.textContent = `${exercise.name}: ${exercise.duration} minutes`;
        exerciseList.appendChild(exerciseDiv);
        totalMins += parseInt(exercise.duration); //add the duration of each exercise to the total minutes
        //delete button
        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Remove';
        deleteBtn.addEventListener('click', function () {
            //remove the exercise from the array
            exercises = exercises.filter(e => e !== exercise);
            saveExercises(); //save the updated exercises to local storage so they persist when we refresh the page
            printExercises(); //reprint the exercises to update the list and total duration
        });
        exerciseDiv.appendChild(deleteBtn);
    })
    //end loop
    totalDurationOutput.textContent = totalMins; //update the total duration output

}

function saveExercises() {
    localStorage.setItem('exercises', JSON.stringify(exercises)); //save the exercises array to local storage as a string
}

function loadExercises() {
    let savedExercises = localStorage.getItem('exercises'); //get the exercises from local storage
    if (savedExercises) { //if there are saved exercises
        exercises = JSON.parse(savedExercises); //parse the string back into an array and store it in the exercises variable
        printExercises(); //print the exercises to the page
    }
}
