/** @format */

//Request user to input a number.
let userNumber = prompt('Enter a number of at least three digits:');
console.log('You entered:' + userNumber);

//Declaring the variables to store the data.
let secondIndex = 1;
let lastIndex = userNumber.length - 1;
let newNum = '';

//Using a 'for loop' to swap the second and the last digit.
if (userNumber.length < 3) {
  console.log('Your entry is invalid');
}

for (let i = 0; i <= userNumber.length - 1; i++) {
  if (i == 1) {
    newNum = newNum + userNumber[userNumber.length - 1];
  } else if (i == lastIndex) {
    newNum = newNum + userNumber[1];
  } else {
    newNum = newNum + userNumber[i];
  }
}
//Output the new number.
console.log('New number:' + newNum);

//Ref: https://medium.com/@ashishkumarjena1437/how-to-find-the-last-digit-of-a-number-in-javascript-with-different-approaches-6a7b4d531d54
//Ref: https://www.geeksforgeeks.org/how-to
//Ref: https://www.programiz.com/javascript/for-loop
//Ref: https://www.w3schools.com/js/js_loop_for.asp
//Assistance was provided by a systems architect as well.
