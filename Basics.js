/*
In 1995 Popular Browser - Netscape Navigator realize that adds websites interactivity using a simple prograaming lang. This browser wants a simple PL.
Bredan Eich works on this browser and made one programming langauge within 10 days.
That programming lang - named Mocha then Livescript then Javascript bcz that time Java is most popular so Bredan take name JS for popularity.
But Java and JS is totally different.

In 1996 - Internet Explorer as a browser came and see NN was became popular due to js so IE - copy few built in features of js and make some built new features and built new programming lang - Jscrpit



*/

//Ternary Operator - 
//if else 
// let age = 6;
// let drink;

// if(age>=5) {
//     drink = "coffee";
// }else {
//     drink = "milk";
// }

// console.log(drink);

//Ternary 
// let age = 6;
// let drink = age >= 5 ? "coffee" : "milk";
// console.log(drink);

// and or operator 
let name = "swati";
let age = 21;

if (name[0] === "s" && age >= 18) {
    console.log("Your name starts with s and age above 18");
} else {
    console.log("inside else");
}

//nested if else 

//Prompt is a function of browser environment and use in html and js
// let winningNumber = 19;
// let userNumber = prompt("Guess a number");

// if(winningNumber === userNumber) {
//     console.log("Your Guess is right");
// }else {
//     if(userNumber < winningNumber) {
//         console.log("too low!!");
//     }else {
//         console.log("too high!!!");
//     }
// }

let tempInDegree = 17;

if(tempInDegree > 40) {
    console.log("too hot");
}else if(tempInDegree > 30) {
    console.log("lets go for swim");
}else if(tempInDegree > 20) {
    console.log("weather is cool");
}else if(tempInDegree > 10) {
    console.log("It is very cold outside");
}else {
    console.log("Extremely cold");
}

console.log("hello");

//switch statement (day)

//loop 
//while loop 
//Sum of first n natural numbers
//Mathematical formula - n * (n+1)/2 // very fast bcz constant time
// let sum = 0;
// let n = 10;

// let i = 0;
// while(i <= n) { // linear time
//     sum += i;
//     i++;
// }

// console.log(sum);

//for loop 
// for(let i=0; i<100; i++) {
//     console.log(i);
// }

//var is functional scope used in block outside but let doesn't.

//Break and Continue
for(let i=0; i<10; i++) {
    if(i === 5) {
    continue;
    }
    console.log(i);
}

console.log("loop is ended.")

//do while loop
let i = 10;
do {
    console.log(i);
    i++;
}while(i <= 9);

console.log(i);



