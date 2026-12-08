//!"this" Object
// The this keyword is used to refer to an object. this keyword refers to the object that is currently executing or calling a function. But the exact object that this refers to depends on how and where this is used.
// this is not a variable. It is a keyword. You cannot change the value of this.
// The value of this depends on how the function is called. Some important cases are:

//? 1. this inside an object
//* When a function is called as an object method, this refers to that object.

const user = {
    name: "Rajat",
    age: 22,
    cast:["A","B","C"],

    intro: function() {
        console.log(this.name); // Rajat
        console.log(this); // { name: 'Rajat', age: 22, intro: [Function: intro], greet: [Function: greet] }
        console.log(this.age); // 22
    },

    // With arrow f'n it cant access this
    greet : ()=>{
        console.log(this); // {} in commonjs & undefined in module & in browser window obj
        console.log(this.age); // undefined
    },
    
    // it is a reg function not arrow function
    casting(){
        this.cast.forEach((cast)=>{
            console.log(`Cast ${cast} audition completed`);
        })
    }
};

// user.intro(); 
// user.greet();  
// user.casting();

//? 2. Alone
//* this refers to the global object (Window). 

// console.log(this); // {} it gives a empty object

 
//? 3. this in a regular function
//* When a regular function is called independently:
//* In strict mode, this is undefined.
//* In non-strict mode, this generally refers to the global object (window in browsers)

// "use strict"; // Also define at top of script otherwise it wont apply

const hello= ()=>{
    console.log(this); // global object(called independently)
}
const hello1= ()=>{
    "use strict"; // must be at top of script otherwise it wont apply
    console.log(this); // {} / undefined
}
// hello(); 
// hello1(); 


//? 4. this in a nested regular function inside an object
//* Nested inner regular function cant access "this"
//* Nested inner arrow function can access "this" and they inherit it from the surrounding scope.

const userA = {
    name: "Rajat",
    
    // Inside regular function also write this
    show() {
        // console.log(this); // this refers to userA
        console.log("Outer this ", this.name); // rajat

        function display() {
            // console.log(this); //global object(called independently not point to userA)
            console.log("Inner this ",this.name); // undefined
        }
 
        const display2=()=> {
            // console.log(this); //  global object(called independently)
            console.log("Inner Arrow this ",this.name); // rajat
        }

        display();
        display2();
    }
};

// userA.show(); 

//? 5. Inside an event
//* this refers to the element that received the event.

//? 6. Using call()
// The call() method invokes/call a function immediately and allows us to set the value of this.
// Syntax: functionName.call(thisValue, arg1, arg2);

const user1 = {
    name: "Rajat",
    age: 22
};

function intro(city, country) {
   console.log(this.name, this.age, city, country);
}

// intro.call(user1, "Delhi", "India");

//? 7. apply()
// The apply() method works almost exactly like call(), but the difference is how we pass arguments.
// Syntax: functionName.apply(thisValue, [arg1, arg2]);

const user2 = {
    name: "Rajat",
    age: 22
};

function intro2(city, country) {
    console.log(this.name, this.age, city, country);
}

// intro2.apply(user2, ["Delhi", "India"]);


//* call() accepts arguments individually.
//* apply() accepts arguments inside an array.

//? 8. bind()
// The bind() method also sets the value of this, but unlike call() and apply(), it does not execute the function immediately.
// Instead, it returns a new function that we can execute later.

const user3 = {
    name: "Rajat",
    age: 22
};

function intro3(city) {
    console.log(`My name is ${this.name} and I live in ${city}`);
}

const newFun = intro.bind(user3, "Delhi");

// Execute later
// newFun();

//! Detached methods
// When you detach a method, it generally loses the original object as the value of this. Detached method if we take ref of method. If "this" is given it will lose the access of "this"

const user4 = {
    name: "Rajat",

    greet() {
        console.log(this.name);
    }
};

const greetUser = user4.greet;

// greetUser(); // undefined 

//! To fix it:
// const greetUser = user4.greet.bind(user);
// greetUser(); // rajat