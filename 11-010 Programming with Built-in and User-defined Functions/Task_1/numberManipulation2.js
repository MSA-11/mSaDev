/** @format */

//this would be a function to collect the 10 numbers from the user.
function getNumbers() {
  //Store numbers in an array.
  let numbers = [];

  //using a 'for loop' to ask the user to a number.
  for (let i = 0; i < 10; i++) {
    let input = prompt('Enter any number' + (i + 1) + ':');
    //Using Number() converts the input into a number.
    let number = Number(input);
    //number.push would be adding each number to the array list.
    numbers.push(number);
  }
  //This would be sending the list back
  return numbers;
}

//Function to find and return the total of all the numbers.
function getTotal(numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

//function to find the index of the highest number.
function getMaxIndex(numbers) {
  let max = numbers[0];
  let maxIndex = 0;

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
      maxIndex = i;
    }
  }

  return maxIndex;
}

//function to find the index of the lowest number.
function getMinIndex(numbers) {
  let min = numbers[0];
  let minIndex = 0;

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < min) {
      min = numbers[i];
      minIndex = i;
    }
  }

  return minIndex;
}

//Calculate the average of the numbers and round off to 2 decimal places.
function getAverage(numbers) {
  let total = getTotal(numbers);
  let average = total / numbers.length;
  //This would return the string with 2 decimal spaces.
  return average.toFixed(2);
}

//Function to find the median' sorting the numbers from lowest to highest (middle is the median).
function getMedian(numbers) {
  //Sort the number in order.
  let sorted = [numbers].sort((a, b) => a - b);
  let mid = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    //If even, average of two middle numbers
    return (sorted[mid - 1] + sorted[mid]) / 2;
  } else {
    // If its an ODD number then return the middle number.
    return sorted[mid];
  }
}

//To execute the code contained in the functions we simply call them.
let userNumbers = getNumbers();

console.log('The numbers you entered are:', userNumbers);
console.log('The total of the all numbers entered:', getTotal(userNumbers));
console.log('The index of the highest number is:', getMaxIndex(userNumbers));
console.log('the index of the lowest number is:', getMinIndex(userNumbers));
console.log('the average rounded off:', getAverage(userNumbers));
console.log('The median is:', getMedian(userNumbers));

//Reference: https://www.shecodes.io/athena/11945-can-i-put-prompt-inside-of-a-function-in-javascript
//Reference: https://www.w3schools.com/jsref/jsref_function.asp
//Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions#function_scopes_and_closures
//Reference: https://www.w3schools.com/js/js_if_else.asp
