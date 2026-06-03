/* Modfiers => In JS, class modifiers are used in the context of classes & objects, although JS doesnt have traditional access modifiers like some other object-oriented languages. However, similar effdects can be achieved using different conventions and techniques
*/

function MyClass(publicField, privateField, protectedField) {
    //Public field
    this.publicField = publicField;  //accessible globally
    //Private field(closure)
    const _privateField = privateField;
    //Protected field
    const _protectedField = protectedField;
    //Public method
    this.publicMethod = function() {
        return `public field : ${this.publicField}`;
    }
    //Private method
    function _privateMethod() {
        return `privateMethod : ${_privateField}`;
    }
    //Protected method
    function _protectedMethod() {
        return `protected field : ${_protectedField}`
    }
    //Method to access protected method
    this.accessProtectedMethod = function() {
        return _protectedMethod();
    }

}

const myObj = new MyClass("Public Data", "Private Data", "Protected Data");
console.log(myObj.publicField);
console.log(myObj._privateField);  //undefined
console.log(myObj._protectedField); //undefined
console.log(myObj.publicMethod());
console.log(myObj._privateMethod());
console.log(myObj._protectedMethod());
console.log(myObj.accessProtectedMethod());

