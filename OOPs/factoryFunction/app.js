//factoryFunction => Its a type of function that is used to create and return objects. Its an alternative way to create objects compared to using constructors and the new keyword.

const user = {
    firstname : 'Heman',
    lastName : 'Singh',
    fullName : function() {
        return `Hello, my name is ${this.firstName} ${this.lastName}`;
    },
}

createPerson = (firstName, lastName, pl) => {
    return {
        firstName,
        lastName,
        pl,
        fullName : function() {
            console.log(`Hello my name is ${this.firstName} ${this.lastName} & I love this ${this.pl}`);
        }
    };
};

const john = createPerson('John', 'Doe', 'JS'); // => createPerson => object attributes => fullName fn //using this keyword
const himanshu = createPerson('Himanshu', 'Singh', 'Java');
const babul = createPerson('Babul', 'Singh', 'JS');
john.fullName();
himanshu.fullName();
babul.fullName();


//practiceQues#

const createCars = (type, brand, model, year) => {
    return {
        type,
        brand,
        model, 
        year,
        carDetails : function() {
            console.log(`Type : ${this.type}\nBrand : ${this.brand}\nModel : ${this.model}\nYear : ${this.year}`);
        },
    };
};

const brezza = createCars('SUV', 'Maruti Suzuki', 'Brezza ZXI+', 2024);
brezza.carDetails();