/** @format */

let correctAnswer = 'b'; //correct correct answer
let userAns = ''; //variable to store user answer
let contQuiz = ''; //continue to play

do {
  //Ask user a multiple choice question'
  userAns = prompt(
    'What colour is the sky? \nA: Purple \nB: Pink\nC: Blue\nD: Yellow'
  );

  //Check for correct answer.
  if (userAns === correctAnswer) {
    console.log('Correct! B is the correct answer');
  } else if (userAns !== correctAnswer) {
    contQuiz = prompt(
      'That is incorrect! would you like to try again? \nY \nN'
    ).toLowerCase();
  }
} while (contQuiz === 'y');
console.log('Thank you for playing');
