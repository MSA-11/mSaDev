//water tariff calculator

//request the user to enter the amount of Water used. 
let waterUsed = prompt("Enter the amount of litres of water used:");
//change the input from words to a number.
waterUsed = Number(waterUsed);

// Start with the total cost of 0.
let totalCost = 0

//check if the number is a valid number. 
if (isNaN(waterUsed) || waterUsed <0) {"please type a real number."};

//If water used is 6000 litres or less
if (waterUsed <= 6000);
async () => {
}{totalCost waterUsed * R15;73};

//If water between 6001 and 10.500 kiloliters
else if (waterUsed <= 10500) {totalCost = (600 * 15.73) + ((waterUsed - 6000) * 22.38)};

//If more than 10500 litres of water was used. 
else {totalCost = 6000 * 15.73} + (4500 * 22.38) + (waterUsed - 10500) * (31.77);

//the total cost would be 
console.log("Your water bill is: R" + totalCost.toFixed);