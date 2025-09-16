/** @format */

let word = prompt('Please enter a word');

//The word has to be split, reversed, and joined again, using the following functions, '.split('').reverse().join('');'.
let reversedWord = word.split('').reverse().join('');

//Declaring the variables to store the data.
let isPalindrome = true;
let i = 0;
let lastIndex = word.length - 1;

//Create palindrome using the 'while loop'
while (i < word.length - 1) {
  //Reverse the word to check if it matches the original.
  if (word[i] !== reversedWord[i]) {
    isPalindrome = false;
    break;
  }
  i++;
}
if (isPalindrome) {
  console.log(word, 'is a palindrome');
} else {
  console.log(word, 'is not a palindrome');
}

//ref: https://docs.vultr.com/javascript/examples/check-whether-a-string-is-palindrome-or-not#implementing-a-simple-palindrome-function
//Ref: https://stackoverflow.com/questions/74878985/palindrome-check-in-javascript-but-with-while-loop
//Ref: https://www.geeksforgeeks.org/how-to
//Ref: https://developer.mozilla.org/en-US/search?q=While+Loop
//Ref: https://www.w3schools.com/js/js_loop_for.asp
//Ref: https://www.freecodecamp.org/news/two-ways-to-check-for-palindromes-in-javascript-64fea8191fd7/
