/*Encapsulation => Its the concept of bundling data(properties) and methods(functions) together within an object, allowing the object to control access to its internal data and behaviour.
This helps to hide implementation details and expose only necessary interfaces to interact with the object. In JS you can achieve encapsulation by using closures, symbools or naminfg conventions to simulate private members and expose public interfaces */

function Counter() {
  let _count = 0; //Private variable

  //public methods that can access & modify the private variable
  this.increment = function () {
    _count++;
  };
  this.decrement = function () {
    _count--;
  };
  this.getCount = function () {
    return _count;
  };
}
const counter = new Counter();
console.log(counter.getCount()); //0
counter.increment(); //1
counter.increment(); //2
counter.increment(); //3
console.log(counter.getCount()); //3
counter.decrement();
console.log(counter.getCount()); //2

/* Abstraction => Its the process of simplifying complex systems into smaller manageable parts. It allows you to focus on thbe essential feayures of an object and hide unnecessary details. In JS one can use abstract classes to define abstract structures and then implement them in concrete objects */

//Abstract class (providing a blueprint for subclasses)
class Animal {
  constructor(name) {
    this.name = name;
  }
  //Abstract method(to be implemented by subclasses)
  makeSound() {
    throw new Error("Method (makeSound) must be implemented");
  }
}
class Dog extends Animal {
  constructor(name) {
    super(name);
  }
  makeSound() {
    return "WOOF!";
  }
}
class Cat extends Animal {
  constructor(name) {
    super(name);
  }
  makeSound() {
    return "MEOW!";
  }
}
const dog1 = new Dog("Buddy");
console.log(dog1.name);
console.log(dog1.makeSound());

const cat1 = new Cat("Whiskers");
console.log(cat1.name);
console.log(cat1.makeSound());

//Inheritance => It allows a class(subclass) to inherit properties and methods from another class(superclass). This enables code reuse and the creation of hierarchial relationships between classes. In JS, inheritance can be achieved through prototype based inheritance(before ES6) or using ES6 classes(with extend keyword) 

//ES5 code
function Animals(name) {
  this.name = name;
} 
Animals.prototype.makeSounds = function() {
  return "Unknown sound";
};
//subclass constructor inheriting from Animals
function Dogs(name) {
  Animals.call(this, name); //call the superclass constructor
}
//setup prototype chain for dog to inherit from Animals
Dogs.prototype = Object.create(Animals.prototype);
//Method specific to Dog
Dogs.prototype.makeSounds = function() {
  return "WOOF!";
}
//Creating instances of the classes
//const genericAnimal = new Animals("Generic Animal");
const dog2 = new Dogs("Buddy 2");
console.log(dog2);
console.log(dog2.makeSounds());

//ES6 code
//superclass
class AnimalsES6 {
  constructor(name) {
    this.name = name;
  }
  makeSoundsES6() {
    return "Unknown sound";
  };
}
//subclass inherting from animal
class DogsES6 extends AnimalsES6 {
  constructor(name) {
    super(name);
  }
  makeSoundsES6() {
    return "WOOF!";
  }
}
const genericAnimalES6 = new AnimalsES6("Generic animal");
console.log(genericAnimalES6.makeSoundsES6());
const dog3 = new DogsES6("Buddy 3");
console.log(dog3.makeSoundsES6());

/*Polymorphism => allows objects to be treated as instances of their parent class, even if they are instances of a subclass. This facilitates writing code that works with different types of objects in a generic way.In JS, polymorphism is achieved through method overriding, where a subclass provides its own implementation of a method that is already defined in the parent class. The code can then use the same method to work with both parent and subclass instances
*/

class Animaul {
  constructor(name) {
    this.name = name;
  }
  makeSoundsP() {
    return "Unknown Sound";
  }
}

class Dawg extends Animaul {
  constructor(name) {
    super(name);
  }

  //Overriding method
  makeSoundsP() {
    return "WOOF!";
  }
}
class Kat extends Animaul {
  constructor(name) {
    super(name);
  }
    //Overriding method
  makeSoundsP() {
    return "MEOW!";
  }
}
function animalInfo(animal){
  console.log(`Name : ${animal.name}\nSound : ${animal.makeSoundsP()}`);
}
const genAnimaul = new Animaul("Generic Animal");
animalInfo(genAnimaul);
const dawg = new Dawg("Buddy3");
animalInfo(dawg);
const kat = new Kat("Whiskers 3");
animalInfo(kat);