/** @format */

//Reference: https://gist.github.com/henrib-cogrammar/ab12d58acce27daffde4ff995c392aee
//Reference: https://www.geeksforgeeks.org/
//Reference: https://calcworkshop.com/quadrilaterals/quadrilateral-properties/

//Define the four sides of the quadrilateral:
let side1 = Number(prompt('Enter the length of side 1')); //using "number" before "prompt" immediately wraps the Number() conversion around it:**
let side2 = Number(prompt('Enter the length of side 2'));
let side3 = Number(prompt('Enter the length of side 3'));
let side4 = Number(prompt('Enter the length of side 4'));

// Define the four corners/angles:
//Another approach you may want to consider is "caching" some checks into a single variable, for example:
//let allCorners90 = (c1 == 90) && (c2 == 90) && (c3 == 90) && (c4 == 90);
let corner1 = Number(prompt('Enter the angle for corner 1'));
let corner2 = Number(prompt('Enter the angle for corner 2'));
let corner3 = Number(prompt('Enter the angle for corner 3'));
let corner4 = Number(prompt('Enter the angle for corner 4'));

//Determine the shape according to length and angle of each corner:
if (
  side1 === side2 &&
  side2 === side3 &&
  side3 === side4 &&
  corner1 === 90 &&
  corner2 === 90 &&
  corner3 === 90 &&
  corner4 === 90
) {
  console.log('Square');
} else if (
  side1 === side3 &&
  side2 === side4 &&
  corner1 === 90 &&
  corner2 === 90 &&
  corner3 === 90 &&
  corner4 === 90
) {
  console.log('Rectangle');
} else if (
  side1 === side2 &&
  side2 === side3 &&
  side3 === side4 &&
  corner1 + corner2 === 180 &&
  corner3 + corner4 === 180
) {
  console.log('Rhombus');
} else if (
  side1 === side3 &&
  side2 === side4 &&
  corner1 + corner2 === 180 &&
  corner3 + corner4 === 180
) {
  console.log('Parallelogram');
} else {
  console.log('Shape not recognized');
}
