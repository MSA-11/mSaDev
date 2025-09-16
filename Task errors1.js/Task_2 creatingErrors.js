/** @format */

let name = 'Zim';
let surname = 'Dollars';
let age = 'thirty three';

let fullMessage = name + surname + ' is ' + age + ' years old.'; //Runtime error; 'age' needs to be cast with String()
//An error would occur as the system would not know to convert the age.
// Logical error; fullMessage does not have appropriate spacing requiring: + " " +
// This error would join the name and surname which is incorrect.
console.log(fullMessage);
//ZimDollars is thirty three years old.
