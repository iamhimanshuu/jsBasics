/* 
every javascript object has anonymous propewrty called prototype. 
Functions & arrays are also an object. 
That prototype will be the parent of that object, prototype property is an object by itself, which have some special property and methods
*/
const obj = {};
console.log(obj);
/*
#Every object is associated with another object. the object (obj) is associated with [[Prototype]] Object.
Which means obj object will inherit all properties of Object.prototype || [[Prototype]] 
*/

//We can check the property of an object in 3 ways
// obj.__proto__
// obj.constructor.protoype
// Object.getPrototypeOf(a)

console.log(obj.__proto__);
console.log(obj.__proto__.__proto__); //null

const arr = new Array();
console.log(arr);
console.log(arr.__proto__.__proto__.__proto__);

function Person(fName, lName, pl) {
    this.fName = fName;
    this.lName = lName;
    this.pl = pl;
}
const heman = new Person("Heman", "Singh", "JS");
console.log(heman.__proto__);

//Changing the built-in method
console.log(Array.prototype);
/*Array.prototype.pop= function() {
    return "POP IT UP BITCH";
}*/
const myArr = ["One", "two", "three"];
console.log(myArr.pop());

String.prototype.hello = function() {
    console.log(this);
    console.log(this.toUpperCase());
};
'hello  and welcome'.hello();

/*Prototypal inheritance => Its a mechanism in JS that allows objects to inherit properties and methods from other objects.
Its a fundamental concept in the language & is based on the prototypal model.
In this model objects can serve as prototypes for other objects forming a hierarchial chain of inheritance.

In JS every object has an internal property called [[Prototype]] which points to its prototype object. When you access a property or method on an object and that property or method is not found in the object itself, JS looks for it in the objects's prototype (and further up the chain, if needed)until it finds the property or it reaches the top of prorotype chain, which is usually Object.prototype */


function Animal(name) {
    this.name = name;
}
Animal.prototype.sound = function() {
    return `${this.name} sound!`
};
let frog = new Animal("frog");
console.log(frog.sound());

function Dog(name, breed) {
    Animal.call(this, breed);
    this.name = name;
    this.breed = breed;
}
// let dog1 = new Dog("buddy", "Golden Retriever")
// console.log(dog1);

//Inherting the animal functionalities to Dog
//Object.create() method creates a new object, using an existing object as the prototype of the newly created object
Dog.prototype = Object.create(Animal.prototype);
//=> This will make all methods added to Animal.prototype available in Dog.prototype
let dog1 = new Dog("buddy", "Golden Retriever")
console.log(dog1);
console.log(dog1.sound());

