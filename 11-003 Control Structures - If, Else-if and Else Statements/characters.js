/** @format */

// User to input data.
let char = prompt('Enter a character:');

// Check if the user input is an uppercase letter.
if (char >= 'A' && char <= 'Z') {
  console.log(`${char}; is an uppercase letter`);
}

// Check if the user input an lower case letter.
else if (char >= 'a' && char <= 'z') {
  console.log(`${char}; is a lowercase letter`);
}
// Check if the user input a number.
else if (Number.isInteger(Number(char))) {
  console.log(`${char}; is a number.`);
}

// If the character is non of the above.
else {
  console.log(`${char}; is not a letter or a number`);
}
