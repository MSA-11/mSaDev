/** @format */

//Request user to enter a number.
//using "number" before "prompt" immediately wraps the Number() conversion around it.
let userNum = Number(prompt('Please enter your number'));

//Determined variables to store the number
let sum1 = 0; //To store the total sum of numbers entered.
let count = 0; //To track how many numbers were entered.

//Then inside that loop call the prompt and set the value to the variable.
while (userNum !== -1) {
  sum1 += userNum;
  count++;

  //Ask user to enter another number
  userNum = Number(
    prompt('Please enter another number (or enter -1 to cancel):')
  );
}
if (count > 0) {
  //Calculating the average.
  let average = sum1 / count;

  //The output after -1 had been entered.
  console.log('The average of the numbers entered is:' + average);
} else {
  console.log('Not a valid entry');
}

//Ref: https://www.google.com/search?q=Javascript+while+loop%27+program+that+always+asks+the+user+to+enter+a+number+till+-1+is+enterd
//Ref: https://www.geeksforgeeks.org/java-while-loop-with-examples/
//Ref: https://www.google.com/search?q=how+to+creat+another+prompt+to+user+within+a+console.log+Javascript
//Ref: https://stackoverflow.com/questions/26907526/javascript-find-average-from-users-input
