/** @format */

//Ask the user to input a number.
let userNumber = prompt('Enter a number:');

//Converting the user number to an integer:
userNumber = Number(userNumber);

//Check if number is divisible by 7 and 11.
if (userNumber % 7 == 0 && userNumber % 11 == 0) {
  console.log(`${userNumber}; is divisible by both 7 and 11`);
} else if (userNumber % 11 == 0) {
  console.log(`${userNumber}; is divisible by 11`);
} else if (userNumber % 7 == 0) {
  console.log(`${userNumber}; is divisible by 7`);
} else {
  console.log(`${userNumber};is divisible by neither 7 nor 11`);
}
//Reference: https://www.geeksforgeeks.org/how-to-check-first-number-is-divisible-by-second-one-in-javascript/
