/*let guestName = prompt(
  'Please enter a maximum of 10 guest names attending the party.'
);
let namesList = guestName.split(',');
//let newGuest = '';
for (let i = 0; i < namesList.length; i++) {
  console.log(namesList[i]);
}
if (newGuest) {
  namesList.push(newGuest);
} else {
  console.log('You have already added 10 people to your guest list.');
  console.log(namesList);
}

//Reference:https://www.w3schools.com/js/js_array_methods.asp

const guestlist = []
 guestList = prompt('Please enter a maximum of 10 guest names attending the party')

 //Check amount of names added.
 if (guestList.length >= 10) {
  console.log('You have already added 10 people to your guest list.')
  console.log(`${guestList}`)
 }break

 let newGuest = prompt('Enter name of extra guest.')
  if (newGuest) {
    guestList.push(newGuest)
  }
 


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
/*==========================================================================
//Request user to enter the guest names.
/*let guestName = prompt(
  'Please enter a maximum of 10 guest names attending the party.'
);
//Create variable to store guest list and split guest list names into an array.
let namesList = guestName.split(',');

//Create variable to store new guest name.
//let newGuest = 'eleven';

//Using the .length to count the number of guests added to the array.
if (namesList.length >= 10) {
  console.log('You have already added 10 people to your guest list.');
  console.log('namesList[0,1,2,3,4,5,6,7,8,9]');
  }
else if (namesList.length < 10) {
  console.log(namesList);
  }
else {
  console.log();
}




//Request user to enter the guest names.
let guestName = prompt(
  'Please enter a maximum of 10 guest names attending the party.'
);
//Create variable to store guest list and split guest list names into an array.
let namesList = guestName.split(',');

//Create variable to store new guest name.
//let newGuest = 'eleven';

//Using the .length to count the number of guests added to the array.
if (namesList.length >= 10) {
  console.log('You have already added 10 people to your guest list.');
  console.log(namesList);
  }
else if (namesList.length < 10) {
  console.log(namesList);
  }
else {
  console.log();
}