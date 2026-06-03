let person = {
    greet : function() {
        console.log(`Hello my name is ${this.fName} ${this.lName}`);
    },
};

const heman = Object.create(person);
heman.fName = "Heman";
heman.lName = "Singh";
heman.greet();

let babul = Object.create(person, {
    fName : {value : "Babul"},
    lName : {value : "Singh"},
});
babul.greet();