/** @format */
//Ask user to enter a message.
let userMessage = prompt('Please enter your message');
//Create a function that can encode any message by moving each letter forward.
function encodedMessage(message) {
  //This would be for the number of letters to shift forward in the alphabet.
  //const shift = 15;

  //My Plain text alphabet will start with my chosen letter 'S' - uppercase
  const plainTextUpper = 'S'.charCodeAt(0);
  //My Cipher text alphabet will start with 15 letters after my chosen letter = 'H' - uppercase
  const cipherTextUpper = 'H'.charCodeAt(0);

  //My Plain text alphabet will start with my chosen letter 'S' - lowercase
  const plainTextLower = 'S'.charCodeAt(0);
  //My Cipher text alphabet will start with 15 letters after my chosen letter = 'H' - lowercase
  const cipherTextLower = 'H'.charCodeAt(0);

  //Store the coded message in an empty string.
  let result = '';

  //We would have to move through each character to determine its value.
  //this can be done using a for loop method.
  for (let i = 0; i < message.length; i++) {
    //Getting the current character,(create variable)
    let char = message[i];

    //Check if the letter / character is in uppercase.
    if (char >= 65 && char <= 90) {
      //Calculate the position of the letters relative to the chosen Letter S, wrap around using +26 then % 26
      let offset = (code - plainTextUpper + 26) % 26;
      //shift this index into the cipher using the H to start with.
      let encodedCode = cipherTextUpper + offset;
      //if result goes past Z = 90, then wrap around back to A.
      if (encodedCode > 90) encodedCode -= 26;
      //Convert the ASCII back to character and add to result.
      result += String.fromCharCode(encodedCode);
    }
    //Check if the letter / character is in lowercase.
    else if (char >= 97 && char <= 122) {
      //Calculate the position of the letters relative to the chosen Letter S, wrap around using +26 then % 26
      let offset = (code - plainTextLower + 26) % 26;
      //shift this index into the cipher using the H to start with.
      let encodedCode = cipherTextLower + offset;
      //if result goes past Z = 90, then wrap around back to A.
      if (encodedCode > 90) encodedCode -= 26;
      //Convert the ASCII back to character and add to result.
      result += String.fromCharCode(encodedCode);
    }

    //if its a space, punctuation marks, full stop or number, it must be kept the same.
    else {
      result += char;
    }
  }
  //Print the encoded message to the console.
  console.log('Encoded message:', result);
}

//Call the function
encodedMessage(userMessage);

/*Reference:https://stackoverflow.com/questions/22624379/how-to-convert-letters-to-numbers-with-javascript
//Reference:https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charCodeAt
//Reference:https://www.30secondsofcode.org/js/s/caesar-cipher/#:~:text=The%20Caesar%20cipher%20is%20a,become%20B%20%2C%20and%20so%20on.
//Reference:https://www.youtube.com/watch?v=g5YxYRVl4ag


A	B	C	D	E	F	G	H	I	J	K	L	M	N	O	P	Q	R	S	T	U	V	W	X	Y	Z
0	1	2	3	4	5	6	7	8	9	10	11	12	13	14	15	16	17	18	19	20	21	22	23	24	25
P	Q	R	S	T	U	V	W	X	Y	Z	A	B	C	D	E	F	G	H	I	J	K	L	M	N	O
A = P										10' LETTER AFTER P IS Z					P CODED TO E										

S	T	U	V	W	X	Y	Z	A	B	C	D	E	F	G	H	I	J	K	L	M	N	O	P	Q	R
0	1	2	3	4	5	6	7	8	9	10	11	12	13	14	15	16	17	18	19	20	21	22	23	24	25
H	I	J	K	L	M	N	O	P	Q	R	S	T	U	V	W	X	Y	Z	A	B	C	D	E	F	G
S = H															H CODED TO W	*/
