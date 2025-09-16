/** @format */

//Ask user to enter guest names.
const guestList = [];
guestlist = prompt(
  'Please enter a maximum of 10 guest names attending the party'
);
if (guestlist >= 10) {
  console.log(
    'You have already added 10 people to your guest list.' + guestlist
  );
  //console.log(guestlist);
} else if (guestList < 10) {
  console.log(guestlist);
} else {
  console.log();
}

/*if (guestList >= [10])
  //Print out the guest list. 
console.log("You have already added 10 people to your guest list.");
console.log(`${guestList}`);
console.log(`${item2}`);
console.log(`${item3}`);

console.log("Example of a for loop 'for (l = 0; l < 5; l++)':");
for (l = 0; l < 5; l++) {
  console.log('The number is ' + l);
}
console.log();*/
console.log("Example of a for loop 'for (l = 0; l < 5; l++)':");
for (i = 0; i < 10; i++) {
  console.log('The number is ' + l);
}
console.log();
