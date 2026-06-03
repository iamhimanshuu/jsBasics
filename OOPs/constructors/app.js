//constructors => these are regular functions used with new keyword to create & initialize objects with shared properties and methods.

function CreatePeople(fName, lName, pl) {
    this.fName = fName;
    this.lName = lName;
    this.pl = pl;
    this.intro = function () {
        console.log(`Hello my name is ${this.fName} ${this.lName} & I work in ${this.pl} language.`);
    };
}

/* new keyword => 
1. first creates empty object
2. sets this to point to that object
3. we can omit the return statement using new keyword
*/
const heman = new CreatePeople('Heman', 'Singh', 'JS');
const babul = new CreatePeople('Babul', 'Singh', 'Java');
console.log(heman);
console.log(babul);
heman.intro();
babul.intro();

function Book(title, author, year) {
    this.title = title;
    this.author = author;
    this.year = year;
    this.getInfo = function () {
        console.log(`${this.title} by ${this.author} (${this.year})`);
    };
}

const book1 = new Book('The Subtle Art Of Not Giving a Fuck', 'Mark Manson', 2020);
book1.getInfo();
const book2 = new Book('Atomic Habits', 'James Clear', 2022);
book2.getInfo();


//practice ques
function Person(name, age, gender) {
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.info = function() {
        console.log(`Name : ${this.name}\nAge : ${this.age}\nGender : ${this.gender}`);
    };
}
let p1 = new Person('Rajiv Singh', 53, 'Male');
p1.info();
console.log(p1.name);
console.log(p1.age);
console.log(p1.gender);

//practiceQues2
function Car(make, model, color, year) {
    this.make = make;
    this.model = model;
    this.color = color;
    this.year = year;
    this.startCar = function() {
        console.log(`Starting the ${this.make} ${this.model}`);
    };
    this.stopCar = function() {
        console.log(`Stopping the ${this.make} ${this.model}`);
    };
}
let car1 = new Car("Maruti Suzuki", "Brezza ZXI+", "Midnight Black", 2024);
let car2 = new Car("Toyota", "Camry", "White", 2020);
car1.startCar();
car2.startCar();
car1.stopCar();
car2.stopCar();



//Built-in constructors
//Number()
const num1 = new Number(10);
const num2 = 10;
console.log(num1);
console.log(typeof num1);
console.log(typeof num2);
//String()
const str = new String("Heman Singh");
console.log(str);
//Boolean()
const bool1 = new Boolean(true);
console.log(bool1);

const arr1 = new Array(1, "Heman Singh", 3);
console.log(arr1);