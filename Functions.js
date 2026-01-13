//function Declaration
//sum of numbers
function sum(num1, num2) {
    return num1 + num2;
}

console.log("sum of two numbers: ",sum(4, 5));

//Take string and return 1st char
function firstChar(anyString) {
    return anyString[0];
}

console.log(firstChar("Swati"));

//Take array and target and return index of target
function findTarget(array, target) {
    for(let i=0; i<array.length; i++) {
        if(array[i]==target) {
            return i;
        }
    }
    return -1;
}

let array = [1, 2, 3, 4, 5];
let target = 4;
console.log(findTarget(array, target));

//Function Expression
// A function expression is a function stored in a variable, used for flexibility and control.

const singHappyBdy = function() {
    console.log("Happy birthday");
}

singHappyBdy();

//Arrow Functions
//check even and odd
const isEven = (num) => {
    return num%2 === 0;
}

console.log(isEven(4));

//Hoisting 
hello();

function hello() {
    console.log("Hello world");
}

//But in function expression and arrow function not use hoisting

console.log("hello");//not work in let and const
var hello = "hello world";
console.log(hello);

//Functions inside function
// function app() {
//     const myFunc = () =>{
//         console.log("hello from myFunc");
//     }

//     const addTwo = (num1, num2) =>{
//         return num1 + num2;
//     }

//     const mul = (num1, num2) =>{
//         return num1 * num2;
//     }

//     console.log("inside app");
//     myFunc();
//     console.log(addTwo(2,3));
//     console.log(mul(4,3));
// }
// app();

//Lexical Scope

/*
Lexical scope means a variable can be used only inside the block or function where it is written, and inside any functions written inside it.

Why it is used:
Because it makes code easy to understand, predictable, and less confusing, since you can know which variables are available just by looking at the code.
*/

const myvar = "value1";

function myApp() {
    
    function myFunc() {

        const myFunc2 = () =>{
            console.log("inside myFunc2", myvar);
        }
        myFunc2();
    }
    console.log(myvar);
    myFunc();
}
myApp();

//Block scope vs Function scope
//Let and const are block scope
//var is function scope

/*
Function Scope

A variable is accessible anywhere inside the function where it is declared.

In JavaScript, var is function scoped.

Block Scope

A variable is accessible only inside the block {} where it is declared.

let and const are block scoped.

Earlier, var was used, but it had scope and bug-related problems.
That’s why let and const were introduced.

“let and const were introduced to fix the scope and bug issues of var and to make JavaScript code safer and more predictable.”
*/

//Default Parameters
/*default parameters mean giving a default value to a function parameter, so if no value is passed, the function still works.*/

/*Why they are used:

Avoids undefined values

Makes code clean and easy to read

No need for extra checks inside the function*/

//handle undefined problem
// function addTwo(a,b) {
//     if(typeof b === "undefined") {
//         b = 1;
//     }
//     return a+b;
// }

// console.log(4);

// function addTwo(a, b=0) {
//     return a+b;
// }

// console.log(addTwo(4));

//Rest Parameters
// Rest parameter allows a function to accept multiple arguments as an array using ....

// function myFunc(a,b,...c){
//     console.log(`a is ${a}`);
//     console.log(`b is ${b}`);
//     console.log(`c is`, c);

// }
// myFunc(1,2,3,4,5,6);

// function addAll(...numbers){
//     let sum =0;
//     for(let number of numbers){
//         sum += number;
//     }
//     return sum;
// }

// console.log(addAll(1,2,3,4,5));

//param destructuring
//Mostly used with object and react.
/*
Parameter destructuring means extracting values from objects or arrays directly in a function’s parameter list to make code cleaner and easier to read.
*/

// const person = {
//     firstName: "Swati",
//     Gender: "Female",
// }

// function printDetails({firstName, Gender}) {
//     console.log(firstName);
//     console.log(Gender);
// }

// printDetails(person);

//Callback function
/*
Callback Function

A callback function is a function passed as an argument to another function and called later.
*/
function myFunc2(name){
    console.log("inside my func2");
    console.log(`Your name is ${name}`);
}

function myFunc(callback) {
    console.log("hello there I am a func.");
    callback("Swati");
}

myFunc(myFunc2);

//Function returning function
//Function return value, array and object 
//pass function as an input and return is called high order functions.
/*
It means a function returns another function as its result.
*/
function func1() {
    function hello() {
        return "hello world";
    }
    return hello;
}

const ans = func1();
console.log(ans());

// Higher Order Function

// A higher order function is a function that takes another function as an argument or returns a function.

//How Js works - 
/*
Everything in js happens inside execution context.

In this variable environment we can store all variables and functions as a key value pairs.

Second component of the execution context is code is executed one line at a time. code compo is also known as thread of execution. It is just like a thread in which whole code is executed one line at a time.

Javascript is a synchronous single- threaded language.

When i say synchronous and single threaded that means js can only execute one command at a time and in a specific order.
*/

/*
How's the beautiful context execution is created with the help of its js program

This execution context is created in two phases - 
1. Creation Phase - It is also known as memory creation phase.

After the memory allocation phase Now code execution phase is executed
Now in the second phase all the values to assigned variable and function is executed.

Whenever any js program is run this call stack is populated with this global execution context

Any execution context is import inside the stack.

This call stack is only for managing these execution context.

whenever is execution is created it push inoto the call stack..

And finally all things goes executed this call stack is empty.

Call stack maintains the order of execution of execution contexts.

Call stack is also known as Execution context stack, Program, control, runtime and machine stack.
*/

/* 
So js engine also creates smthg known as window
In this, these functions and variables are created by js engine and into the global space. and also you can access these anywhere.

js engine also create this keyword and in the global level this points to the window object.

window is actually a global object which is created along with the global execution context.

Whenever the run js program, a global object and global execution is created along with this execution this keyword is also created.

js program can be run anywhere and any device and any browser and eventhough file is empty js engine is created global object.

this === window -> true at the global level.

Whenever you create an execution context a this is created along with it even for the functional execution context and even for the global execution context and at the global level this points to the global object i.e window in case of browser.

if any code you write in js inside the global space.

Anything which is not inside function that is global space.these get attached to the window.

How we access to it?
console.log(window.a); -> get output.
*/

/*
Closure is a function together with its lexical environment or closure along with its lexical scope together bundled is known as closures.

functions along with its lexical scope forms a closure.

A closure is the combination of a function bundled together to its surrounding state(lexical environment)
*/

/*What is function statement and expression and statement vs expression?

Ans - Function Statement (Function Declaration)
What is it?

A function defined using the function keyword with a name.

Example:
function add(a, b) {
  return a + b;
}

Why we use it?

Readable

Can be used before it is defined

Hoisting:

 Fully hoisted (can be called before declaration)

add(2, 3); 

function add(a, b) {
  return a + b;
}

3️⃣ Function Expression
What is it?

A function stored in a variable.

Example:
const add = function (a, b) {
  return a + b;
};

Why we use it?

More control

Common in callbacks

Works well with arrow functions

Hoisting:

Not hoisted

add(2, 3); // error

const add = function (a, b) {
  return a + b;
};

Is a function expression really an expression?

ans - Yes 
Because it produces a function value.

const fn = function () {
  return "Hello";
};


Here:

function(){...} → expression

It returns a function object.

Q why function declarations are hoisted, but function expressions and arrow functions are not.

Ans - “Function declarations are hoisted with their body, allowing calls before the definition. Function expressions and arrow functions are assigned to variables, so only the variable is hoisted, not the function, making pre-declaration calls impossible.”

Hoisting in JavaScript

Hoisting = JavaScript “moves” declarations to the top of the scope before executing the code.

Variable declarations (var) are hoisted but not their values.

Function declarations are hoisted with their body.

Why this works:

JS engine sees the function declaration first during compilation.

It “knows” the function exists even before it appears in the code.

 Fully hoisted with body.

 Function Expression -
 Why this fails:

const sayHello is hoisted as a variable, but the value (the function) is not assigned yet.

At the time sayHello() runs, sayHello is in the temporal dead zone → ReferenceError.

Arrow Function

Arrow functions are always function expressions.

Same rule as function expressions.

The variable sayHello is hoisted but undefined until assigned.

Cannot call before definition.

Anonymous function - 
A function without a name is called Anonymous functions.
Anonymous functions are used when the functions are used as values. You can assign anonymous function to a variable, so it acts like a value. Here you can use AF.

But in function statement you cannot use AF.

Named Function expression -
var b = function xyz() {
   console.log(xyz)//calling a function
}
xyz() - it gives reference error, xyz is not defined.

Diiff b/w parameters and arguments?
The values which we passed inside a func are known as arguments and these identifier which get those values are known as parameters.

First Class Functions/first class citizen - 
The ability of functions to be used as value and can be passed this an argument to another functions and can be returned from the functions.  
*/