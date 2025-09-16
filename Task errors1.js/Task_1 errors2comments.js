// This example program is meant to demonstrate errors.
 
// There are some errors in this program, try run the program by pressing F5.
// Now look at the error messages and find and fix the errors.

let animal = Lion                         //Compilation error:'Lion' is under the wrong syntax, needs to be within " " in order to be declared.
                                          //Compilation error; semicolon needed at the end of the line.      
let animalType = "cub";                   //      
let numberOfTeeth = 16;                   //      
let numberOfLegs = "4";                   //logical error: "4" is being declared as a string and not a number, should be 3      

fullSpec = "This is a {animal}. It is a {number_of_teeth} and it has {animal_type} teeth"
//Compilation error: keyword 'let' not used to create the variable.
//Compilation error: this should not be a string "", but should be placed with in template literals, ``.
//Compilation error: when referencing a variable, the {} cannot be used but ${} should be used instead. 
//Compilation error: number_of_teeth should be referenced as number_of_teeth.
//Compilation error: animal_type should be referenced as animalType.
//logical error: number of teeth and animal type should be swapped around in order for the sentence to read correctly. 
//logical error: a full stop is required at the end of the sentence as well.

if (numberOfLegs = 3) {
console.log full_spec;                   //Compilation error: brackets needed around full_spec
                                        //Compilation error: the _ between the full and spec should be removed as it is undefined.        
}