// console.log(window);
// console.log(this); //global object i.e. window object
// console.log(this == window); //true
// window.firstName = "Heman";
// console.log(window);
// this.lastName = "Singh";
// console.log(this);

// printThis = () => {
//   return this;
// };
// console.log(printThis());

const obj = {
  firstName: "Heman",
  lastName: "Singh",
  fullName: function () {
    //In arrow fn will refer to window object
    return `${this.firstName} ${this.lastName}`; //owner object
  },
};
const res = obj.fullName();
console.log(res);

//practice ques
const person = {
  name: "Heman Singh",
  age: 22,
  greetRegular: function () {
    return `Hello, my name is ${this.name} & I am ${this.age} years old.`;
  },
  greetArrow: () => {
    return `Hello, my name is ${this.name} & I am ${this.age} years old.`;
  },
};

console.log(person.greetRegular());
console.log(person.greetArrow());
