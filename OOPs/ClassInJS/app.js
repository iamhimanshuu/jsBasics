/*Classes are one of the featuresb introduced in ES6
=> A class is ablueprint for the object. You cancreate an object from the class
=> You can think of the class as a sketch (prototype) of a house. It contains all the details about the floors, doors etc. Based on these descriptions you build the house
=> since many houses can be made from the same description we can create many objects from a class
*/

// class declaration
class Person {
    constructor(fName, lName, age) {
        //Instance members
        this.fName = fName;
        this.lName = lName;
        this.age = age;
        this.printUserInfo = function() {
            console.log(`Name : ${this.fName} ${this.lName}\nAge : ${this.age}`);
        };

    }
    //prototype members
    greet() {
        console.log(`Hello there ${this.fName} ${this.lName}!`)
    };
}


const heman = new Person("Heman", "Singh", 22);
console.log(heman);
heman.printUserInfo();
heman.greet();

class Programmer extends Person {
    constructor(fName, lName, age, pl, experience) {
        super(fName, lName, age); //this just calls the parent of constructor
        this.pl = pl;
        this.experience = experience;
        this.ProgrammerInfo = function() {
            console.log(`Name : ${this.fName} ${this.lName}\nProgramming Language : ${this.pl}\nExperience : ${this.experience}`)
        }
    };
}
const babul = new Programmer("Babul", "Singh", 22, "JS", 2);
babul.printUserInfo();
babul.ProgrammerInfo();
babul.greet();

//PracticeQues
class Hero {
    constructor(name, level) {
        this.name = name;
        this.level = level;
    }
    //prototype members
    greets() {
        console.log(`Hello ${this.name}, you are of level ${this.level}`)
    }
}
let hero1 = new Hero("Akshay Kumar", 1);
hero1.greets();
class Mega extends Hero {
    constructor(name, level, hits) {
    super(name, level);
    this.hits = hits;
    this.megaStar = function() {
        console.log(`${this.name} is a mega star because he has ${this.hits} hits`);
    };
    }
}
let heroM = new Mega("Govinda", 1, 15);
heroM.greets();
heroM.megaStar();

