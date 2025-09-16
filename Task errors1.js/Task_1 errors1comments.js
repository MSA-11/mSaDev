// This example program is meant to demonstrate errors.
 
// There are some errors in this program.
// Now look at the error messages and find and fix the errors.

console.log "Welcome to the error program";    //Compilation error; brackets needed around Welcome to the error program.
    Console.log "\n";                          //Compilation error; brackets needed around "\n",
      

    let ageStr = "24 years old";               //Compilation error; the '=' should be used instead. 
    age = Integer(ageStr)                      //Runtime error: Integer is not a valid function, parseInt could be used instead. 
    console.log("I'm"+age+"years old.");       //Logical error: fullMessage does not have appropriate spacing requiring: + " " + 
let three = "3";                               //logical error: "3" is being declared as a string and not a number, should be 3

    let answerYears = age + three;             //using "number" before immediately wraps the Number() conversion around it.

console.log "The total number of years:" + "answerYears";  //Compilation error; brackets needed around "The total number of years:" + "answerYears"
                                                          // answerYears should be a variable.
                                                
 answerMonths = answer*12            //Compilation error; keyword 'let' not used to create the variable and space not used between answer * 12. answer should be answerYears.
console.log "In 3 years and 6 months, I'll be " + answerMonths + " months old"; //Compilation error; brackets needed around In 3 years and 6 months, I'll be " + answerMonths + " months old"

//HINT, 330 months is the correct answer