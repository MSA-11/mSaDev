/** @format */

//Ask user to enter a word.
let word = prompt('Please enter a word:');

//Replace every second character with a '!'
function replaceEverySecondChar(word, replacementChar = '!') {
  let newWord = '';
  //looping through each character in the word.
  for (let i = 0; i < word.length; i++) {
    //only the second characters must be changed, index 1, 3, 5.
    if (i % 2 !== 0) {
      newWord += replacementChar;
    } else {
      newWord += word[i];
    }
  }
  return newWord;
}

//Function to reverse the word.
function reverseWord(word) {
  //Split the word into letter, reverse them then join again.
  return word.split('').reverse().join('');
}

//function to make every sixth letter a uppercase.
function everySixLettUpperCase(word) {
  //Create an empty string to store the outcome.
  let result = '';

  //looping through each character
  for (let i = 0; i < word.length; i++) {
    //if its the sixth letter make index 5, 11,.. an upper case letter.
    if ((i + 1) % 6 === 0) {
      result += word[i].toUpperCase();
    } else {
      result += word[i];
    }
  }
  return result;
}

//function to get the ASCII for each character in the word.
function getAsciiValue(word) {
  //Create an empty array to hold the ascii value.
  let asciiArray = [];

  //loop through each character.
  for (let i = 0; i < word.length; i++) {
    //this would get the ascii for each character then push into the array.
    asciiArray.push(word.charCodeAt(i));
  }
  return asciiArray;
}

//To execute the code contained in the functions we simply call them.
console.log(word);
console.log(replaceEverySecondChar(word));
console.log('Reversed word:' + reverseWord(word));
console.log(
  'Every sixth letter made upper case:' + everySixLettUpperCase(word)
);
console.log(
  'The ascii value character for each letter is:' + getAsciiValue(word)
);

//Reference: https://stackoverflow.com/questions/67289152/accessing-and-manipulating-html-input-using-javascript
//Reference: https://www.google.com/search?q=a+javascript+function+to+replace+every+second+character+in+a+string&rlz=1C1PNRB_enZA1145ZA1146&oq=a+javaScript+function
//Reference: https://www.w3schools.com/js/js_functions.asp
//Reference: https://www.geeksforgeeks.org/sums-of-ascii-values-of-each-word-in-a-sentence/?ref=rp
//Reference: https://www.google.com/search?q=using+javaScript+functions+to+replace+every+second+character
