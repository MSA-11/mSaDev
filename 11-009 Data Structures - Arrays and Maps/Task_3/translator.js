/** @format */

//Creating a Map of English to Afrikaans.
let translator = new Map();

// English - Afrikaans pairs.
translator.set('blue', 'blow');
translator.set('red', 'rooi');
translator.set('yellow', 'geel');
translator.set('green', 'groen');
translator.set('orange', 'oranje');
translator.set('purple', 'pers');
translator.set('black', 'swart');
translator.set('white', 'wit');

//Ask user which color they would like to convert to Afrikaans.
let color = prompt('Which color would you like to translate to Afrikaans?');
//Convert the user response toLowerCase, to correspond with map.
color = color.toLowerCase();
//Check if the chosen color is in the translator.
if (translator.has(color)) {
  let afrikaans = translator.get(color);
  console.log(translator.get(color));
} else {
  console.log('Please try a different color');
}
