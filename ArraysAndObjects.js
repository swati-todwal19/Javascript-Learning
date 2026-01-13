//Arrays 
// let fruits = ['mango', 'Apple', "Orange"];
// console.log(fruits);
// fruits[0] = "Strawberry";
// console.log(fruits);
// console.log(typeof fruits);
// console.log(Array.isArray(fruits));

//push(last end) and pop(last remove)
// fruits.push("Grapes");
// console.log(fruits);
// let poppedElement = fruits.pop();
// console.log(fruits);
// console.log("My popped element is: ", poppedElement);

//unshift(Add start), shift(remove start)
// fruits.unshift("Pomegranate");
// console.log(fruits);
// fruits.shift();
// console.log(fruits);

//Primitive vs Refrence data type 
// let array1 = ["Swati", "Siddhi"];
// let array2 = array1;
// console.log("array1 = ",array1);
// console.log("array2 = ",array2);

// array1.push("Gunnu");
// console.log("After pushing element to array1: ");
// console.log("array1 = ",array1);
// console.log("array2 = ",array2);

//Refrence data types stored in heap memory and pointer allocated to stack but in this array1 and 2 has the same address.
//Two pointer points to the same array.

//Primitive
let num1 = 5;
let num2 = num1;
console.log("num1 = ", num1);
console.log("num2 = ", num2);
num1++;
console.log("After incrementing to num1: ");
console.log("num1 = ", num1);
console.log("num2 = ", num2);

//How to clone and concatenate two arrays.
let array1 = ["Swati","gunnu"];
// let array2 = array1;

//1st methd - slice
// let array2 = array1.slice(0).concat(["item1", "item2"])
// console.log("array1 = ",array1);
// console.log("array2 = ",array2);
// array1.push("Siddhi");
// console.log("array1 = ",array1);
// console.log("array2 = ",array2);

//2nd Method - concat
// let array2 = [].concat(array1, ["item1", "item2"]);
// console.log("array1 =", array1);
// console.log("array2 =", array2);

//3rd method (new way) - spread operator
// let array2 = [...array1, "item1", "item2"];
// console.log("array1 =", array1);
// console.log("array2 =", array2);

//for loop in array
let fruits = ["apple", "banana"];

for(let i=0; i<fruits.length; i++) {
    // console.log(fruits[i]);
    console.log(fruits[i].toUpperCase());
}

//use const for creating array
//bczz stored in heap memory pointer points to the same address 
//Most of the developer use const in refrence data types.
// const veg = ["Onion","Tomato"];
// console.log(veg);
// veg.push("Potato");
// console.log(veg);

//while loop in array 

//for of loop in array
// for…of loop

// for…of is used to get values from a collection.

// Mostly used with arrays and strings

// You get the actual value, not the index

const superHeroes = ["Marvel", "RaceCar"];

// for(let superHero of superHeroes) {
//     console.log(superHero);
// }

//for in loop
// for…in loop

// for…in is used to get keys (or indexes).

// Mostly used with objects

// For arrays, it gives the index

const arr2 = [];

for(let index in superHeroes) {
    arr2.push(superHeroes[index].toUpperCase());
}

console.log(arr2);

//mainly used for of loop and for loop

//array Destructuring
// Destructuring means:

// 👉 Taking values out of an array or object and putting them into variables in an easy way.

const myArr = ["value1", "value2", "value3", "value4"];

let [myvar1, myvar2, ...mynewarr] = myArr;
//Also using slice
console.log("myvar1 = ", myvar1);
console.log("myvar2 = ", myvar2);
console.log("mynewarr = ", mynewarr);

//objects is a refrence type.
// Arrays are good but not sufficient for real Data.
// Objects stored key value Pairs.
// objects dont have index.

//how to create objects 
// const person = {
//     name: "Swati",
//     age: 21,
// }
// console.log(person);

//How to access values from objects.
// console.log(person.name);
// console.log(person["age"]); //bcz key is string in constant.

//how to add key value pairs in objects.
// person.gender = "female";
// console.log(person);

//diff b/w dot and bracket notation
// Dot notation (.)

// Dot notation is used to access object properties using a fixed name.

// When to use dot notation

// When you know the property name

// When the property name is a valid variable name

// Most common and clean

// Bracket notation ([])

// Bracket notation is used to access object properties using a string or a variable.

// When to use bracket notation

// When the property name is in a variable

// When property name has spaces or special characters

// When property name is dynamic

const key = "email";
const person = {
    name: "Swati",
    age: 21,
    "person hobbies": ["Listening Music", "Gaming"],
}

// console.log(person);
// console.log(person["person hobbies"]);

// person[key] = "swati11@gmail.com";
// console.log(person);

//how to iterate objects
//for in loop
for(let key in person){
    // console.log(`${key}: ${person[key]}`);
}

//Object.keys
console.log(typeof (Object.keys(person)));
console.log(Object.keys("person"));
console.log(Array.isArray(Object.keys(person)));

//Computed Properties
const key1 = "objkey1";
const key2 = "objkey2";

const value1 = "myvalue1";
const value2 = "myvalue2";

const obj = {
    [key1]: "myvalue1",
    [key2]: "myvalue2",
}
console.log(obj);

obj[key1] = value1;
obj[key2] = value2;
console.log(obj);

//spread operator in objects 
//if same key exist in multiple times then only baad wali key consider hogi.

//object destructuring same as array destructuring.

//objects inside array - very useful in real world applications.
//used when multiple info store of multiple users
const users = [
    {userId: 1, firstName: "harshit", gender: 'male'},
    {userId: 2, firstName: "Mohit", gender: "Male"},
]

for(let user of users) {
    console.log(user);
}

//Nested Destructuring
// [user1, user2, user3] = users;
// console.log(user1);

[{firstName: user1firstName}, , user3] = users;
console.log(user1firstName);

// Array Destructuring - 
// Extract values from an array into separate variables
//Ex -
// const numbers = [10, 20, 30];
// const [a, b, c] = numbers;

// console.log(a, b, c); // 10 20 30

// Object Destructuring - 
//  Extract values from an object into separate variables
//  Ex -
//  const person = { name: "Aman", age: 25 };
// const { name, age } = person;

// console.log(name, age); // Aman 25

//Rename Variables -
// const { name: personName, age: personAge } = person;
// console.log(personName, personAge); // Aman 25


















