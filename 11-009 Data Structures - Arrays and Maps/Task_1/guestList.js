/** @format */

//Ask user to enter the names of 10 guests.
let guestList = prompt(
  'Please enter a maximum of 10 guest names attending the party separated by commas.'
);
//Split guest list names into an array.
guestList = guestList.split(',');

//check that the guest list is not more than 10.
if (guestList.length < 10) {
  console.log(guestList);
} else {
  //The ".Slice" ensures that only 10 guest names are displayed.
  console.log(
    'You have already added 10 people to yor guest list:',
    guestList.slice(0, 10)
  );
}

//Request user to enter the guest names.
/*let guestName = prompt(
  'Please enter a maximum of 10 guest names attending the party.'
);
//Create variable to store guest list and split guest list names into an array.
let guestList = guestName.split(',');

//Create variable to store new guest name.
//let newGuest = 'eleven';

//Using the .length to count the number of guests added to the array.
if (guestList.length >= 10) {
  console.log('You have already added 10 people to your guest list.');
  console.log(guestList[0]);
  console.log(guestList[1]);
  console.log(guestList[2]);
  console.log(guestList[3]);
  console.log(guestList[4]);
  console.log(guestList[5]);
  console.log(guestList[6]);
  console.log(guestList[7]);
  console.log(guestList[8]);
  console.log(guestList[9]);
} else if (guestList.length < 10) {
  console.log();
} else {
  console.log();
}

//Reference:https://www.w3schools.com/js/js_array_methods.asp
//Reference:https://medium.com/@conboys111/how-does-the-add-delete-and-clear-method-work-in-javascript-sets-3313bcdc6295
//Reference:https://www.freecodecamp.org/news/javascript-array-handbook/#heading-how-arrays-work-in-javascript

//one, two, three, four, five, six, seven, eight, nine, ten
//Request user to enter the guest names.
let guestList = prompt(
  'Please enter a maximum of 10 guest names attending the party'
);
//Display the guest list
//console.log(guestList.split(','));

//Create variable to store new guest.
let newGuest = 'eleven';

for (let i = 0; i < guestList.length; i++) {
  console.log(guestList);

  if (guestList.length >= 10) {
    //guestList.push(newGuest);
    console.log('You have already added 10 people to your guest list.');
  } else {
    console.log(guestList);
  }
}

/*Request user to enter the guest names.
let guestName = prompt(
  'Please enter a maximum of 10 guest names attending the party.'
);
//Create variable to store guest list and split guest list names into an array.
let namesList = guestName.split(',');

//Create variable to store new guest name.
let newGuest = '';

//Using a for loop with the ".length" function, count the amount of names added.
for (let i = 0; i < namesList.length; i++) {
  //console.log(namesList[i]);
}
//At this point the client wants to add another guest, the system must reject it.
if (newGuest) {
  namesList.push(newGuest);
} else {
  console.log('You have already added 10 people to your guest list.');
  console.log(namesList);
}*/
