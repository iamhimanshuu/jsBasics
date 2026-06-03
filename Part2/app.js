//literals
console.log("Hello");
console.log(`Hello Himanshu`);
const firstName = "Heman";
const lastName = "Singh";
console.log(`My name is : ${firstName} ${lastName}`);

function info() {
  return `My name is Heman Singh & I am 22 years old.`;
}
console.log(`${info()}`);
//practice ques
let color1 = "Brown";
let animal1 = "Fox";
let color2 = "White";
let animal2 = "Dog";
console.log(
  `The quick ${color1} ${animal1} jumps over the lazy ${color2} ${animal2}`
);

//Arrow functions
function greet(username) {
  return `Hello ${username}`;
}
console.log(greet("Heman Singh"));
//can be reduced to
greeting = (username) => {
  return `Hello ${username}`;
};
console.log(greeting("Heman Singh"));
//for single parameter (dont have to use ()) & single line of code
const greets = (username) => `Hello ${username}`;
//example
function double(n) {
  return n * 2;
}
console.log(double(5));
//with arrow function
const times2 = (n) => n * 2;
console.log(times2(5));
/*practice ques
setTimeout(() => {
  console.log("Hello");
  setTimeout(() => {
    console.log("Hey");
    setTimeout(() => {
      console.log("Namaste");
      setTimeout(() => {
        console.log("Hi");
        setTimeout(() => {
          console.log("Bonjour");
        }, 2000);
      }, 2000);
    }, 2000);
  }, 2000);
}, 2000);   */

//enhanced literals(when key and value both are the same delete one of the two)
function user(name, age, qualification) {
  return {
    name: name,
    age: age,
    qualification: qualification,
    intro: function () {
      console.log(
        `I have a ${qualification} degree and I want to be the best JS coder`
      );
    },
  };
}
console.log(user("Heman", 22, "B.E"));
user("Heman", 22, "B.E").intro();
//using enhanced literals
user1 = (name, age, qualification) => {
  return {
    name,
    age,
    qualification,
    intro() {
      console.log(
        `I have a ${qualification} degree and I want to be the best JS coder`
      );
    },
  };
};
console.log(user1("Heman", 22, "B.E"));
user1("Heman", 22, "B.E").intro();
//practice ques 1
abc = (a, b, c) => {
  return {
    a,
    b,
    c,
  };
};
console.log(abc(1, 2, 3));
//ques 2
var lib = {
  sum: (a, b) => a + b,
  mul: (a, b) => a * b,
};
console.log(lib.sum(2, 3));
console.log(lib.mul(2, 3));
//ques 3
getpersionES6 = (name, age, height) => {
  return {
    name,
    age,
    height,
  };
};
console.log(getpersionES6("Heman", 22, 180));

//default function parameters
countTo5 = (count) => {
  if (count == true) {
    for (let i = 0; i <= 5; i++) {
      console.log(`Count : ${i}`);
    }
  }
};
countTo5(true);
ratings = (rate) => {
  if (rate == 5) {
    console.log(`High ratings :)`);
  } else if (rate == 0) {
    console.log(`Low ratings :(`);
  }
};
//practice ques
multiply = (a, b = 1) => {
  return a * b;
};
console.log(multiply(2)); //2   (default value of b is 1)

//spread operators => ...
giveMe4 = (a, b, c, d) => {
  console.log(`a : ${a}`);
  console.log(`b : ${b}`);
  console.log(`c : ${c}`);
  console.log(`d : ${d}`);
};
const colors = ["saffron", "white", "blue", "green"];
giveMe4(1, 2, 3, 4);
giveMe4(colors);
giveMe4(...colors); //a : saffron b : white and-so-on

const strNums = ["one", "two", "three"];
const moreStrnums = ["four", "five", "six"];
console.log([...strNums, ...moreStrnums]);
let peoples = ["Heman", "Shimpee", "Himanshu"];
console.log("Minnie", ...peoples);

const obj1 = { x: 1, y: 2 };
const obj2 = { z: 3, a: 4 };
console.log({ ...obj1, ...obj2 });

let person = {
  name: "Heman Singh",
  age: 22,
  gender: "Male",
};
console.log({ ...person, address: "Lucknow" });
//practice ques
let arr = [1, 2, 3];
let arr1 = [4, 5];
console.log([...arr, ...arr1]);

const user2 = {
  name: "Heman",
  age: 22,
};
const cloneUser = { ...user2 };
console.log(cloneUser);

//restParameter => as an array, it provides a way to write variadic functions in JS
//using (...) lets the function accept multiple parameters if provided
user3 = (...userData) => {
  console.log(userData);
};
user3("Heman");
user3("Heman", 22, "Lucknow");

persaun = (fName, lName, ...hobbies) => {
  console.log(fName, lName);
  console.log(hobbies);
};
persaun("Heman", "Singh", "Riding bikes", "programming", "humor");

//Destructuring => allows "unpacking" of values from data structures into distinct variables

const food = ["chilli paneer", "dal", "roti"];
for (let i = 0; i < 3; i++) {
  console.log(food[i]);
}

const [one, two, three] = food;
console.log(one);
console.log(two);
console.log(three);

let a, b;
[a = 5, b] = [, 2];
console.log(a, b);

f = () => {
  return [1, 2];
};
let aa, bb;
[aa, bb] = f();
console.log(aa);
console.log(bb);
//assigning the rest of an array to a variable
const [aaa, ...bbb] = ["one", "two", "three", true, 12, [one]];
console.log(bbb);
//practice ques
const collors = ["red", "green", "blue", "yellow", "orange"];
const [col1, col2, col3] = collors;
console.log(col1);
console.log(col2);
console.log(col3);
//In object destructuring the order doesnt matter but the name does matter
const myCar = {
  brand: "Maruti Suzuki",
  car: "Brezza",
  model: "ZXI+",
  color: "midnight black",
};
const { brand, car, model, color } = myCar;
console.log(brand);
console.log(car);
console.log(model);
console.log(color);
//practice ques
const persooon = {
  name: "HemAN",
  age: 23,
  gender: "male",
  country: "India",
};
const { name, age, country } = persooon;
console.log(name);
console.log(age);
console.log(country);

const num = { x: 100, y: 200 };
const { x: new1, y: new2 } = num;
console.log(new1);
console.log(new2);

//object destructuring and rest operator
let { aaaa, bbbb, ...rest } = { aaaa: 100, bbbb: 200, c: 300, d: 400, e: 500 };
console.log(aaaa);
console.log(bbbb);
console.log(rest);
//practice ques
const perrson = {
  name: "Heman Singh",
  age: "30",
  gender: "male",
  country: "India",
};
const { name: personName, age: personAge, country: personCountry } = perrson;
console.log(personName);
console.log(personAge);
console.log(personCountry);
printPersonInfo = ({ name, age, country }) => {
  console.log(name);
  console.log(age);
  console.log(country);
};
printPersonInfo(perrson);

//example
let options = {
  title: "My menu",
  items: ["item1", "item2"],
};
showMenu = ({
  title,
  items: [item1, item2],
  width: w = 100,
  height: h = 200,
}) => {
  console.log(title, w, "*", h);
  console.log(item1);
  console.log(item2);
};
showMenu(options);

//nested destructuring
const songs = [
  { name: "lucky you", singer: "joyner lucas" },
  { name: "just like you", singer: "NF" },
  { name: "humble singer", singer: "kendrick Lamar" },
  { name: "cold shoulder", singer: "central cee" },
  { name: "they not like us", singer: "kendrick lamar" },
];
const [, , { name: n, singer: s }] = songs;
console.log(s);
console.log(n);

/*ternary operator
condition ? exprIfTrue : exprIfFalse;
*/
let password = "Heman123";
passChecker = (password) => {
  return password.length >= 8
    ? `Strong password`
    : `Password should be 8 characters.`;
};
console.log(passChecker(password));

const agge = 17;
const isAdult = agge >= 18 ? "Adult" : "Minor";
console.log(isAdult);
//practice ques
let wallet = 50;
let costItem1 = 50;
const canBuy = wallet >= costItem1 ? "Buy product" : "Insufficient funds";
console.log(canBuy);

//for...in loop =>used to iterate over the enumerable properties of an object. Its a way to loop throught the keys of objects
let perrsaun = {
  name: "Heman Singh",
  age: 23,
  gender: "Male",
};
for (let key in perrsaun) {
  console.log(key, perrsaun[key]);
}
let list = ["one", "two", "three", "four"];
for (let idx in list) {
  console.log(idx, list[idx]);
}
//practice ques
const obj = { a: 1, b: 2, c: 3 };
for (let key in obj) {
  console.log(key, obj[key]);
}
/*for...of loop => introduced in ES6, it allows you to iterate directly over the values of iterable data structures without dealing with their keys
 */
let peeples = ["Heman", "john", "brad"];
for (let peeple of peeples) {
  console.log(peeple);
}
const text = "Hello";
for (let alphabet of text) {
  console.log(alphabet);
}
//practice ques
const array = ["a", "b", "c"];
for (let ele of array) {
  console.log(ele);
}

/*for each helper => we pass an anonymous callback function, this fn gets called one time for every element in the array & logic inside it gets executed
 */
const coloors = ["teal", "blue", "red", "green"];
coloors.forEach((color) => console.log(color));

const words = ["hello", "bird", "table", "football", "pipe"];
words.forEach((word, idx, arr) => {
  arr[idx] = word[0].toUpperCase() + word.substring(1);
});
console.log(words);
//practice ques
let numArray = [4, 5, 24];
let sum = 0;

numArray.forEach((num) => {
  return (sum += num);
});
console.log(sum);

//map() method creates a new array populated with the results of calling a provided function on every element in the calling array
let numbers = [1, 2, 3, 4, 5];
let dubble = numbers.map((num) => num * 2);
console.log(dubble);
//map method gives us new array while forEach method gives modified existing array
//practice ques
let randomArr = [2, 6, 100, 24, 23];
let mappedArr = randomArr.map((product) => product * 10);
console.log(mappedArr);

//filter() method allows to create a new array that contain the elemetnts that pass a certain condition
const saungs = [
  { name: "Lucky You", duration: 4.34 },
  { name: "Just Like You", duration: 3.23 },
  { name: "The Search", duration: 2.33 },
  { name: "Old Town Road", duration: 1.43 },
  { name: "The Box", duration: 5.23 },
];
console.log(saungs.filter((song) => song.duration > 3));

const computers = [
  { ram: 4, hdd: 100 },
  { ram: 8, hdd: 200 },
  { ram: 16, hdd: 100 },
  { ram: 2, hdd: 500 },
  { ram: 16, hdd: 1000 },
];
console.log(computers.filter((com) => com.ram == 16));

//practice ques
const ages = [32, 33, 16, 40];
console.log(ages.filter((age) => age >= 18));
//ques2
const worrds = [
  "spray",
  "limit",
  "elite",
  "exuberant",
  "destruction",
  "present",
];
console.log(worrds.filter((word) => word.length > 6));

//find() method => allows to fiund the first element that matches a specific condition
const peiples = [
  { name: "Heman", age: 17 },
  { name: "John", age: 18 },
  { name: "Alex", age: 20 },
  { name: "Alex", age: 30 },
  { name: "Jimmy", age: 30 },
];
console.log(peiples.find((person) => person.name == "Alex"));
const posts = [
  { id: 1, content: "political post" },
  { id: 2, content: "funny post" },
  { id: 3, content: "sad post" },
];
console.log(posts.find((post) => post.content == "funny post"));
//practice ques
let products = [
  { name: "checkers", category: "toys" },
  { name: "harry potter", category: "books" },
  { name: "iphone", category: "electronics" },
  { name: "learn php", category: "books" },
];
console.log(products.filter((product) => product.category == "books"));

//every() & some() method
let peopulse = ["Heman", "Jordan", "Alex"];
console.log(peopulse.every((people) => people.length >= 4));   //true
console.log(peopulse.some(people => people.length <= 3));   //false

let prodocts = [
  { name: "checkers", category: "toys" },
  { name: "harry potter", category: "books" },
  { name: "iphone", category: "electronics" },
  { name: "learn php", category: "books" },
];
let allProductBooks = prodocts.every(product => product.category == "books");
let someProductBooks = prodocts.some(product => product.category == "books");
console.log(`Some books : ${someProductBooks}`);
console.log(`All product books : ${allProductBooks}`);

/*reduce() method => applies to each element of an array, accumulating the results into single value
*/
const nombers = [1, 2, 3, 4, 5];
console.log(nombers.reduce((p, c) => {
  console.log(`Previous : ${p}`);
  console.log(`Current : ${c}`);
  return p + c;
  /* 0 + 1 => 1
     1 + 2 => 3
     3 + 3 => 6
     6 + 4 => 10
     10 + 5 => 15
  */
}, 0)); 

const pupils = [
  {name : "Heman", age : 23},
  {name : "Peter Griffin", age : 29},
  {name : "Alex", age : 33},
  {name : "Minnie", age : 50},
];
let oldestAge = pupils.reduce((p, c) => (c.age > p ? c.age : p), 0);
console.log(oldestAge );

const warrds = ['apple', 'banana', 'orange', 'banana', 'apple', 'orange', 'apple', 'grape'];
const wordFreq = warrds.reduce((freqMap, word) => {
  freqMap[word] = freqMap[word] || 0 + 1;
  return freqMap;
}, {});
console.log(wordFreq);

//practice ques
const nos = [2, 3, 4, 5, 6];
calcProduct = (nos) => {
  return nos.reduce((accumulator, currProduct) => accumulator * currProduct)
};
console.log(calcProduct(nos));

//map data structure
const map = new Map();
const keyOne = "string";
const keyTwo = {};
const keyThree = function() {};

map.set(keyOne, "ValueOfKey1");
map.set(keyTwo, "ValueOfKey2")
map.set(keyThree, "ValueOfKey3")
console.log(map);
console.log(map.keys());
console.log(map.values());
console.log(map.delete(keyTwo));
console.log(map.size);

//iterating over a map
for(let [key, value] of map) {
  console.log(`${key} -- ${value}`);
}

for(let key of map) {
  console.log(key);
}

for(let value of map.values()) {
  console.log(value);
}
//practice ques
const map1 = new Map();
map1.set("a", 1);
map1.set("b", 2);
map1.set("c", 3);
console.log(map1);
map1.get("a");
console.log(map1.size);
map1.delete('b');
console.log(map1.size);

/* set is a built in data structure that represents a collection of unique values */
const myValues = [1, 2, 3];
const mySet = new Set(myValues);
mySet.add('apple')
mySet.add('banana')
mySet.add('orange')
mySet.add('orange') //doesnt include duplicate values
console.log(mySet);
console.log(mySet.has('banana'));
mySet.delete('banana');
console.log(mySet);
//mySet.clear();
//console.log(mySet);
for(let item of mySet) {
  console.log(item);
}
//practice ques
let values = ['a', 'b', 'c'];
const letters = new Set(values);
letters.add('d');
for(let item of letters) {
  console.log(item);
}

/*symbol => is uniques & immutable primitive datatype a symbol is often used as identifies for object properties to avoid naming conflicts */
const mySymbol = Symbol();
console.log(typeof mySymbol);

//comparing symbols
const mySymbol1 = Symbol('name');
const mySymbol2 = Symbol('name');
console.log(mySymbol1 == mySymbol2);
const aubject = {};
aubject[mySymbol1] = 'value1';
aubject[mySymbol2] = 'value2';
console.log(aubject);

const symbols1 = Symbol('name');
const symbols2 = Symbol('name');
const heman = {};
heman.age = 19;
heman['gender'] = 'male';
heman['gender'] = 'female';
heman['symbol1'] = 'Alex';
heman['symbol2'] = 'John';
console.log(heman);
//practice ques
const fuud = Symbol();
console.log(typeof fuud);
const fuudObj = {
  ingredient1 : 'capsicum',
  ingredient2 : 'paneer',
  ingredient3 : 'onion',
};
fuudObj[Symbol('fuuud')] = 'Chilli paneer';
console.log(fuudObj);


