/** @format */

const guestList = [];

//Get 10 guest names using a do-while loop
do {
  let userInput = prompt('please enter the guest name attending the party:');
  guestList.push(userInput);
} while (guestList.length < 10);

console.log('Guest list:', guestList);

//Check to see if user would like to replace a guest.
let newGuest = prompt(
  'Would you like to replace someone on the guest list with another guest? \nY \nN'
).toUpperCase();

if (newGuest === 'Y') {
  let replacementGuest = prompt(
    'please enter the name of the guest who you would like to replace:'
  );

  if (guestList.includes(replacementGuest)) {
    let index = guestList.indexOf(replacementGuest);
    let newGuestName = prompt('Please enter the name of the new guest:');
    //Make sure to replace the guest at the correct index.
    guestList[index] = newGuestName;
    console.log('New guest list:', guestList);
  } else {
    console.log('Guest not found:', guestList);
  }
}

//Reference: as per the review document.
