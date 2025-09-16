/** @format */

//Ask user to enter the names of 10 guests.
let guestList = prompt(
  'Please enter a maximum of 10 guest names attending the party.'
);
//Split guest list names into an array.
guestList = guestList.split(',');

//check that the guest list is not more than 10.
if (guestList.length < 10) {
  console.log(guestList);
  //If more than 11 guests are required.
} else {
  console.log('You have already added 10 people to yor guest list:', guestList);
}
//prompt if new user wants to be added
let newGuest = prompt(
  'Would you like to replace someone on the list with this person? \nY \nN'
).toUpperCase();

if (newGuest === 'Y') {
  //Find the guest to replace.
  let replaceGuest = prompt('Please enter guest name you want to replace');
  console.log(replaceGuest);
  //Request new guest name.
  newGuest = prompt('Please enter the new guest name');
  console.log(newGuest);
  //Find the index of the guest to replace using '.indexOf'
  let index = guestList.indexOf(replaceGuest);

  guestList[index] = newGuest;
  console.log('Update guest list:', guestList);
} else {
}
console.log();

//Reference: https://medium.com/@jsomineni/3-ways-to-convert-string-into-array-in-javascript
//Reference:https://www.google.com/search?q=javascript+adding+a+new+guest+to+a+guest+list+that+limits+to+10+guests+only
//Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
