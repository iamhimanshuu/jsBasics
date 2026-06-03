console.log("Hello, my name is Heman");
//alert("Hello, my name is Heman");
console.log("Hello World");

console.table({ name: "Heman", age: 22 });

// clg ==> console.log()
// log ==> console.log()

//declared variable
let name;
//console.log(name); => undefined
/*var_name : 
 let hemanWebdev
 let _hemanWebdev
 let $hemanWebdev
*/

//assign value
let banana;
banana = "yellow";
console.log(banana);

var youtubeChannel = "MrBeast";
console.log(youtubeChannel);
youtubeChannel = "Sidemen";
console.log(youtubeChannel);

const bestYoutuber = "Sidemen";
// bestYoutuber = "Mr Beast"; => Error

/* (reserved_keyword) (var_name) (type_of_value) */

// PracticeQues
var myName = "Heman";
var ambition = "Programmer";
var gender = "Male";
var instaHandle = "i.himanshuu__";
console.log(myName, ambition, gender, instaHandle);

let num = 100;
console.log(num);
console.log(typeof num);
console.log(num - num);
console.log(num + num);
console.log(num * num);
console.log(num / num);
console.log(num % num);
console.log(num ** 2);
let counter = 0;
counter++; //increment
console.log(counter);

//Practice ques

let firstFaveNum = 40524;
let secondFaveNum = 93;

console.log(firstFaveNum + secondFaveNum);
console.log((firstFaveNum % secondFaveNum) + secondFaveNum);

//Boolean => True || False
let isTrue = true;
console.log(isTrue);

let notANumber = NaN;
console.log(notANumber);

let number = 10;
console.log(number + undefined);

/* falsy values
    => false
    => null
    => undefined
    => 0
    => -0
    => NaN
    => '', "", `` (empty strings)

    ***All valus mentioned above return false in JS***
*/

let notDefined = undefined;
console.log(notDefined);
let noDefined;
console.log(noDefined);
let nullValue = null;
console.log(nullValue);
/* null can be set by the programmer when a variable doesnt has a value whereas undefined is set by the compiler as an error for undefined variables */

let isJsProgrammingLanguage = true;
let isJsHard = false;
console.log(isJsProgrammingLanguage, isJsHard);
let favNumber = 40524;
console.log(favNumber + undefined);

/*Comparision Operators
    => relational Operators
        <, >, <=, >=
    => equality operators
        === strict equality (type + value)
        !== strict not-equality operators (type + value)
        == loose equality operator (value)
        != loose not-equality operator (value)
*/
console.log("10" === 10);
console.log("10" == 10);
console.log(10 === 10);
console.log("10" !== 10);
console.log("10" != 10);

//practice ques
let firstFavNumb = 40524;
let secFavNumb = 93;
console.log(firstFavNumb > secFavNumb);

//Strings ('', "", ``)

let firstName = "Heman ";
let secName = "Singh";

//concatenation
console.log(firstName + secName);
console.log(firstName.concat(secName));

/*
Differences between Concat and Append
In append the original list is simply modified while concatenation creates a new list all together
*/

//append
console.log((firstName += ", 23, M"));

//Length
console.log(firstName.length);
firstName = "Heman";
console.log(firstName.length);

//cases
console.log(firstName.toLowerCase());
console.log(firstName.toUpperCase());

//Slice method (start index begins from 0 but end index from 1)
console.log(firstName.slice(0, 3).toLowerCase()); //=>hem

//split & join
console.log(firstName.split("").join("-"));
console.log(firstName.split(" ").join(""));
//split breaks string into array characters and join reverts it back to a string

//includes
console.log(firstName.includes("H")); //case sensitive
console.log(firstName.includes("l"));

//trim
firstName = "       Heman     ";
console.log(firstName);
console.log(firstName.trim());

let desc = `this is some 
random text`;
console.log(desc);

firstName = "Heman";
let fullName = `${firstName} ${secName} Bhriguvanshi`;
console.log(fullName);

//practice ques
let favActorFN = "Govinda";
let favActorLN = "Ahuja";
let favActorFullN = favActorFN.concat(" " + favActorLN);
console.log(favActorFullN);
let upperCase = favActorFullN.toUpperCase();
console.log(upperCase);
let message = `My favorite actor is ${upperCase} & he is a great dancer!`;
console.log((message += " His best movie is ASGM"));

//Type conversion
let money = "50";
console.log(money);
console.log(typeof money);

//convert string to number
money = parseInt(money);
console.log(typeof money);

money = "50";
money = +money;
console.log(money);
console.log(typeof money);

money = "50";
money = Number(money);
console.log(typeof money);

//convert number to string
money = 50;
console.log(typeof money.toString());
console.log(typeof String(money));

//convert string to decimal
money = "50.245";
money = parseFloat(money);
console.log(typeof money);

/*conditional statements (controls the flow of program)
if(condition) {...}
else if(condition) {...}
else {...}
*/
let time = 20;
let greetings;
if (time >= 5 && time < 12) {
  greetings = "Good Morning";
  console.log(greetings);
} else if (time >= 12 && time < 16) {
  greetings = "Good Afternoon";
  console.log(greetings);
} else {
  greetings = "Good Night";
  console.log(greetings);
}

/*switch statement
switch (expression) {
    case x:
        //print
        break;
    case y:
        //print   
        break;
    default :
        //print
} */

//practice ques
let fruit = "Orange";
switch (fruit) {
  case "Banana":
    console.log("Banana is good.");
    break;
  case "Orange":
    console.log("I dont like Orange.");
    break;
  case "Apples":
    console.log("How you like them Apples?");
    break;
  default:
    console.log("Ive never heard of that fruit!");
}

/* for loop (DRY - Dont Repeat Yourself)
for (initialExp; condition; incrementExp) {
    
} */
for (let i = 0; i <= 5; i++) {
  console.log("Hello World!", i);
}

//nested loop
for (let i = 1; i <= 5; i++) {
  console.log("--outerLoop--");
  for (let j = 1; j <= 5; j++) {
    console.log("--innerLoop--");
  }
}

//practice ques
for (let i = 0; i <= 5; i++) {
  console.log("Heman");
  for (let j = 0; j <= 5; j++) {
    console.log(i);
  }
}

/* while loop
while (condition) {
  //code block to be executed
  //increment || decrement
} */
let i = 1;
while (i <= 5) {
  console.log("Hello World", i);
  i++;
}
//practice ques
let x = 10;
let y = 1;
while (x < 110) {
  console.log("Heman", y);
  x++;
  y++;
}

/* do-while loop
  do {
      //code to be executed
      //increment || decrement
  } while (condition);
*/
//practice ques
let z = 20;
do {
  console.log("Heman");
  z++;
} while (z < 30);

/* Logical operators
=> AND (&&)  both operands/boolean should be true 
=> OR (||)   one of the operands/boolean should be true
=> NOT (!)   true if operand is false & vice-versa
*/
const a = true;
const b = false;
const c = 4;
console.log(a && b); //false
console.log(a || b); //true
console.log(!a); //false
console.log(c > 2 && c < 6); //true

//Arrays => 0 based index
//empty array
const myList = [];
console.log(myList);

const numArray = [1, 2, 3, 4, 5];
console.log(numArray);

let strArr = ["eat", "sleep", "code", "repeat"];
//Accessing items from array
console.log(strArr[2]);

//nested || 2D array
let nestArr = ["one", ["two", "three"], "four"];
console.log(nestArr);
console.log(nestArr[1]);
console.log(nestArr[1][1]);

//practice ques
let favSingers = ["Himesh Reshamiya", "KK", "Lucky Ali"];
console.log(favSingers[0]);
let favNos = [1, 2, 3, 4];
let mixedArr = [favSingers, favNos, "string", 123, true];
for (let i = 0; i < mixedArr.length; i++) {
  console.log(mixedArr[i]);
}

//array methods
const fruits = ["apple", "pomegrante", "mango", "strawberry", "pineapple"];
console.log(fruits.push("banana"));
console.log(fruits.pop());
console.log(fruits.shift());
console.log(fruits);
console.log(fruits.unshift("apple"));
console.log(fruits);
const newFruits = ["orange", "grapes", "papaya"];
console.log(fruits.concat(newFruits));

const pl = ["javascipt", "java", "python", "php"];
console.log(pl.includes("PHP"));
console.log(pl.join("-"));
console.log(pl.reverse());
console.log(pl.reverse());
console.log(pl.slice(0, 2));
//in slice the start index begins from 0 but end index begins from 1
const nums = [4, 3, 5, 9, 0];
console.log(nums.sort()); //doesnt work for 2 or more digit no
console.log(pl.sort());

//OBJECTS => key-value pairs
let person = {
  fName: "Heman",
  lName: "Singh",
  gender: "M",
  age: 22,
  location: ["Lucknow", "UP"],
  isCoder: true,
};
console.log(person);

//accessing items from objects
console.log(person.age);
console.log(person["location"]);

//adding new key-value pair after-the-fact
person.qualification = "B.Tech";
console.log(person["qualification"]);

//deleting a key-value pair
delete person.gender;

//practice ques
let car = {
  type: "SUV",
  model: "Brezza",
  color: "midnight black",
};
console.log(typeof car);
car["type"] = "sub 4m SUV";
console.log(car);
car.wheels = "diamond-cut alloys";
console.log(car);

/* Functions
functionName(parameter) {...}
*/
function greet() {
  console.log("Hello World!");
}
//call || run || execute
greet();

function sayHello(userName) {
  console.log(`Hello ${userName} !`);
  console.log("Hello " + userName + "!");
}
sayHello("Heman Singh");
//return keyword
function add(x, y) {
  return x + y;
}
console.log(add(5, 2));
//practice ques
function myFunction(x, y) {
  return x * y;
}
console.log(myFunction(5, 2));

//function declaration
function myFunc(username) {
  console.log(username);
}
//function expression
const greets = function (user) {
  console.log(`Hello ${user}`);
};
greets("John");

/*callback function
when we provide a function as an (argument) to other function, that function is known as callback function
*/
function showCallFunc(fn) {
  const value = 10;
  fn(value);
}
showCallFunc(function (value) {
  console.log(value);
});

function greetss(name, cb) {
  console.log(`Hello ${name}`);
  cb();
}
function cb() {
  console.log(`I am callback function`);
}
greetss("John", cb);
//practiceQues
function genFind(age) {
  console.log(`Since your age is ${age} you are of generation ${calGen(age)}`);
}
function calGen(age) {
  if (age <= 24) {
    return "GenZ";
  } else if (50 > age >= 25) {
    return "Mileninal";
  } else {
    return "Boomer";
  }
}
genFind(45);

//practice ques 2
function showCallFunc(fn) {
  const ten = 10;
  fn(ten);
}
function fn(ten) {
  console.log(ten);
}
showCallFunc(fn);
//OR
function showCallFunc(fn) {
  const ten = 10;
  fn(ten);
}
showCallFunc(function fn(ten) {
  console.log(ten);
});

//Scope of a variable
let textMessage = "Hi"; //Global scope
console.log(textMessage);

function showMessage() {
  let textMessage = "Hello"; //local scope
  console.log(textMessage);
}
showMessage();

//Method => function inside an object
/*function sayHi() {
  return `Hello, my name is ${man.name} and I am ${man.age} years old.`;
}
const man = {
  name: "Heman",
  age: 23,
  sayHi,
};
console.log(man.sayHi()); */
const man = {
  name: "Heman",
  age: 22,
  greet: function () {
    return `Hello, my name is ${man.name} and I am ${man.age} years old.`;
  },
};
console.log(man.greet());

//JSON (JavaScript Object Notation)
const hero = {
  "name" : "Heman Singh",
  "age" : "22",
  "email" : "js@gmail.com",
  "isProgrammer" : true,
  "hobbies" : ["Reading", "Running", "Cooking"],
  "address" : {
      "city" : "Lucknow",
      "Locality" : "Gokuldham Colony"
  }
};

//JSON.stringify()
console.log(hero);
console.log(JSON.stringify(hero));
const stringJSON = JSON.stringify(hero);
//JSON string back into object
console.log(JSON.parse(stringJSON));

//year, month, day, hours, minutes, seconds, milliseconds
const currDate = new Date(2024, 2, 24, 12, 30, 0, 0);
console.log(currDate);

const date = new Date();
const year = date.getFullYear();
console.log(`Year : ${year}`);
console.log(`Month : ${date.getMonth()}`);
console.log(`Day : ${date.getDay()}`);
console.log(date.toDateString());
console.log(date.toISOString());
console.log(date.toLocaleString());
date.setDate(date.getDate() + 1);
date.setDate(date.getDate() - 1);
console.log(date);

//setInterval
//setInterval(() =>
  //console.log(`This function will be executed every 2 sec.`), 2000);

//setTimeout
setTimeout(function () {
  console.log(`This function will be executed after 3 seconds`);
}, 3000);

//clearInterval
const intervalId = setInterval(function () {
  console.log(`Executed at interval 1s`);
}, 1000);
//stop the interval after 10 sec
setTimeout(function () {
  clearInterval(intervalId);
  console.log(`Interval stopped`);
}, 10000);