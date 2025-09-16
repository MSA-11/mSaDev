/** @format */

// Number Variables.
let myFirstNumber = 5;
let mySecondNumber = 10;

// String Variables.
let myFirststring = 'long';
let mySecondString = 'short';

// Boolean Variable.
let myBoolean = true;

// Output the result of multiplying the two numerical values.
myFirstNumber;
mySecondNumber;
console.log(myFirstNumber * mySecondNumber);

// Concatenate the two string variables and output the result.
myFirststring = 'long';
mySecondString = 'short';
console.log(myFirststring + mySecondString);

// Output of multiline string using template literals.
console.log(`The boolean is: ${myBoolean}
The first number is: ${myFirstNumber}
The second number is: ${mySecondNumber}
${myFirstNumber} x ${mySecondNumber} = ${myFirstNumber * mySecondNumber}
The first string is: ${myFirststring} 
The second string is: ${mySecondString}
These two together make: ${myFirststring} ${mySecondString}.`);
