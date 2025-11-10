

// alert("JS is working!")

console.log("This is a message from the app.js!");

//this is how we would declare a variable in c#
// we know that C# is a strict programming language, so we have to declare the data type
// string myName = "Karla";

//JS is a loosely typed programming language
//We use the 'Let' prefix to declare when we would need to change the variable later
let myString = "Joseph";
let anotherString = 'Duarte'; //JS will allow both single and double for strings.
let myInt = 4;// this is an integer
let myBool = true;// this is a boolean
let myNull = null;//this is a null value

var oldWay = "This is the old way to create variables"//AVOID USING VAR

myString="Karla";
console.log(myString);

//we can use const to prevent reassignment of the variable
const pi =3.14;
// pi=4;

console.log(myInt + pi);
//JS will implicitly convert data types when necessary
console.log(myString + myInt);//JS will convert the integer to a string and concatenate

console.log(myString+""+anotherString);//concatenation in JS
console.log(`FullName: ${myString} ${anotherString} `);//Template literals in JS (ES6)
let myArray =[1,2,3,4, "Five", true];
console.log(myArray);


let myElement = document.getElementById("myElement");
console.log(myElement);
myElement.textContent="I changed the text from JS!";

//this is a comment in my app js on josephs test branch