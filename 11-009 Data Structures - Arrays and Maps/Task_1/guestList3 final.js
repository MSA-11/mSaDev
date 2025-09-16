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
let newGuest = prompt(
  'Would you like to add a new guest? \nY \nN'
).toUpperCase();

//newGuest = prompt('Would you like to replace someone on the list with this person? \nY \nN').toUpperCase();

if (newGuest === 'Y') {
  let replaceGuest = prompt('Please enter guest name you want to replace');
  console.log(replaceGuest);

  newGuest = prompt('Please enter the new guest name');
  console.log(newGuest);

  let index = guestList.indexOf(replaceGuest);
  guestList[index] = newGuest;
  console.log('Update guest list:', guestList);
} else {
  console.log();
}

//Reference:https://www.w3schools.com/js/js_array_methods.asp
//Reference:https://medium.com/@conboys111/how-does-the-add-delete-and-clear-method-work-in-javascript-sets-3313bcdc6295
//Reference:https://www.freecodecamp.org/news/javascript-array-handbook/#heading-how-arrays-work-in-javascript

//let guestList = [];
guestList = prompt(
  'Please enter a maximum of 10 guest names attending the party.'
);
// one, to, tree, for, five, six, sevn, eit, nine, ten

//Create variable to store guest list and split guest list names into an array.
guestList.split(',');

//Using a for loop with the ".length" function to count the amount of names added.
for (let i = 0; i < guestList.length; i++) {
  //console.log(guestList[i]);
}

let newGuest;
//At this point the client wants to add another guest, the system must reject it.
if (newGuest) {
  guestList.push(newGuest); //Adding a name to the list.
} else {
  console.log('You have already added 10 people to your guest list.');
  console.log(guestList);
  //Adding functionality so that the user may replace someone on the guestlist.
}
newGuest =
  prompt(`Would you like to replace someone on the list with this person ${newGuest} \nY \nN
`).toLowerCase();

if (newGuest === y) {
  newGuest = prompt('Please enter new guest name');
  console.log('You have already added 10 people to your guest list.');
}
