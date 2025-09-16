/** @format */

//Function to add the to numbers.
function add(x, y) {
  return x + y;
}

//function to subtract the second from the first number.
function subtract(x, y) {
  return y - x;
}

//function to multiply the the two numbers.
function multiply(x, y) {
  return x * y;
}

//function to divide the first number by the second number.
function divide(x, y) {
  return x / y;
}

//Ask the user to input first number.
//Adding "Number before prompt" ensure that the string is converted.
const num1 = Number(prompt('Please enter your first number'));
//Ask user to enter the second number.
const num2 = Number(prompt('Please enter your second number'));

//Ask the user what operation would they like to perform on those two numbers.
let operation = prompt(
  'What operation would you like to perform on those numbers: add, subtract, multiply, divide'
);

//Do the operation using an if statement.
if (operation === 'add') {
  //Perform the operation.
  //Display the result.
  console.log(`${num1} + ${num2} = ${add(num1, num2)}`);
} else if (operation === 'subtract') {
  console.log(`${num1} - ${num2} = ${subtract(num1, num2)}`);
} else if (operation === 'multiply') {
  console.log(`${num1} * ${num2} = ${multiply(num1, num2)}`);
} else if (operation === 'divide') {
  console.log(`${num1} / ${num2} = ${divide(num1, num2)}`);
} else {
  //If the operation is not recognized.
  console.log('Invalid selection');
}

//Reference: https://www.google.com/search?q=basic+math+programming+program+in+javascript
//Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseFloat
//Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions#function_scopes_and_closures
