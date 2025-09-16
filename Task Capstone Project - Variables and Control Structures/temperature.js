let metricTemp = prompt(
  'In which metric is the temperature you are converting? (C for Celsius, F for fahrenheit, K for Kelvin)'
).toUpperCase();

//Ask user to input the temperature number which needs to be converted:
//Using "number" before "prompt" immediately wraps the Number() conversion around it:
let tempNumber = Number(
  prompt('Input the temperature number you would like to convert')
);

//Ask user to input the metric of temperature that it should be converted to:
let newMetricTemp = prompt(
  'To which metric would you like to convert the temperature? (C for Celsius, F for fahrenheit, K for Kelvin)'
).toUpperCase();

let convertTemp; //This would be the variable used to store new calculated metric and value after conversion is done:
// Alt + 0176 = Symbol °C
// Alt + 0176 'C == K - 273.15' = Symbol °F

//Converting to Celsius.
if (metricTemp === 'F' && newMetricTemp === 'C') {
  convertTemp = ((tempNumber - 32) * 5) / 9; //C = (F − 32) × 5⁄9
  console.log(`${tempNumber}°F is ${convertTemp.toFixed(2)}°C`);
} else if (metricTemp === 'K' && newMetricTemp === 'C') {
  convertTemp = tempNumber - 273.15; //C = K – 273.15
  console.log(`${tempNumber}K is ${convertTemp.toFixed(2)}°C`);

  //Converting to Fahrenheit.
} else if (metricTemp === 'C' && newMetricTemp === 'F') {
  convertTemp = (tempNumber * 9) / 5 + 32; //F = (C × 9/5) + 32
  console.log(`${tempNumber}°C is ${convertTemp.toFixed(2)}°F`);
} else if (metricTemp === 'K' && newMetricTemp === 'F') {
  convertTemp = ((tempNumber - 273.15) * 9) / 5 + 32; //F = (K – 273.15) × 9⁄5 + 32
  console.log(`${tempNumber}K is ${convertTemp.toFixed(2)}°F`);

  //Converting to Kelvin.
} else if (metricTemp === 'C' && newMetricTemp === 'K') {
  convertTemp = tempNumber + 273.15; //K = C + 273.15
  console.log(`${tempNumber}°C is ${convertTemp.toFixed(2)}K`);
} else if (metricTemp === 'F' && newMetricTemp === 'K') {
  convertTemp = (tempNumber * 9) / 5 - 459.67; // K = (F − 32) × 5⁄9 + 273.15
  console.log(`${tempNumber}°F is ${convertTemp.toFixed(2)}K`);
  // Invalid entry.
} else {
  console.log('Your entry is invalid');
}
//Reference - https://byjus.com/temperature-conversion-formula/