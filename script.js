// script tag connect html with js.
console.log("hello");
//alert("Swati Khandelwal");
window.console.log("Swatiiii");//This console is also a part of window.

let x = 10;
const y = 5;
console.log(window.x);
console.log(x);

//console.dir(document);
// console.log(document.body.childNodes[3].innerText = "DOM learn by Shradha Khapra");

console.log(document.body);

//According to basis of user input that changes called dynamic changes/ manipulation - DOM

//Benefits of html, css and js make separate files-
// 1. It increases readability.
// 2. Modularity
// 3. It helps with browser caching.//it fastest loading time for refresh after changes in js separate files.
//It is a better and more efficient way of writing js.

//Window object - 
// The window object represents an open window in a browser. It is browser's object (not js) and is automatically created by browser.

// It is global object with lots of properties and methods.

//DOM Manipulation - 
//1. Selecting with id - 
// let heading = document.getElementById("heading");
// console.log(heading);
// console.dir(heading);

//when multiple elements in same category then we use class - Selecting with class -
// let headings = document.getElementsByClassName("heading-class");
// console.log(headings);
// console.dir(headings); 
//these are like html collection.

//NOTE - When id is not exist then id is null and in class - empty collection.

//Selecting with Tags - 
//console.dir(document.getElementsByTagName("p"));

//Query Selector - It returns NodeList.
// console.dir(document.querySelector(".heading-class"));

//console.dir(document.querySelectorAll(".heading-class"));

//first child property - 
//It returns the first child in the Tree.
//console.dir(document.firstChild);

//Last child property - 
// It returns the last child of the node.
//console.dir(document.body.lastChild);

// let div = document.querySelector("div");
// console.dir(div)

//innerHtml - Tag related, html related information

//We can dynamically, runtime change in innerText and html.

//TextContent - shows hidden element.
// let heading = document.querySelector("h1");

//Lets Practice -
//Q1 Create a H2 heading element with text - "Hello Js". Append "from Apna college student" to this text using JS.

// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);

// h2.innerText = h2.innerText + " from Apna College Students";
// console.log(h2.innerText);

//Q2 Create 3 divs with common class name - "box". Access them and add some unique text to each of them.
// let divs = document.querySelectorAll(".box");
// console.dir(divs[0]);

// for(div of divs) {
//     console.log(div.innerText);
// }

// divs[0].innerText = "new unique value 1";

//Get Attributes - 
//getAttribute(attr) ->to get the attribute value
//setAttribute(attr, value)-> to set the attribute val
//node.style -> change style

// let div = document.querySelector("div");
// console.dir(div);

// let id = div.getAttribute("id");
// console.log(id);

// let name = div.getAttribute("name");
// console.log(name);

// let para = document.querySelector("p");
// console.dir(para);

// console.log(para.getAttribute("class"));
// console.log(para.setAttribute("class", "newClass"));

// let div = document.querySelector("div");
// console.dir(div);

// div.style.backgroundColor = "green";
// div.style.fontSize = "26px";
// div.innerText = "Hello!";

//DOM Manipulation - Insert, Delete Elements
// let newBtn = document.querySelector("button");
// newBtn.innerText = "click me!";
// console.log(newBtn);

// let divbox = document.querySelector("#bigBox");
// divbox.append(newBtn);
// divbox.prepend(newBtn);
// divbox.before(newBtn);
 //divbox.after(newBtn);
 
 //add new child element
//   let p = document.createElement("p");
//   p.innerText = "Hello, I am a para";
//  divbox.appendChild(p);
//  divbox.removeChild(p);
 

//  let newHeading = document.querySelector("h1");
//  newHeading.innerHTML = "<i>Hi, I am new!</i>"

//  document.querySelector("body").prepend(newHeading);

//  //Remove 
//  let para = document.querySelector("p");
//  //para.remove();

//  newHeading.remove();




// let btn1 = document.querySelector("#btn1");

// 2. DOM Property Handler
// btn1.onclick = () => {
//     console.log("btn1 was clicked.");
//     let a = 25;
//     a++;
//     console.log(a);
// };

let div = document.querySelector(".box");

div.onmouseover = () => {
    console.log("You are inside div");
};

let btn2 = document.querySelector("#btn2");
let parentdiv = document.querySelector("#parent");

// btn2.addEventListener('click', () => alert("First"));
// btn2.addEventListener('click', () => alert("Second"));
parentdiv.onclick = (evt) => {
    console.log(evt);//evt name - pointer event
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.currentTarget);
    console.log(evt.cancelable);
    console.log(evt.bubbles);
    console.log(evt.clientX, evt.clientY);
}

btn2.addEventListener("click", () => {
    console.log("HANDLER1");
});

const handler2 = () => {
    console.log("HANDLER2");
}
btn2.addEventListener("click", handler2);

btn2.addEventListener("click", () => {
    console.log("HANDLER3");
});

btn2.addEventListener("click", () => {
    console.log("HANDLER4");
});

btn2.removeEventListener("click", handler2);

//Let's Practice - 
//Q1 Create a toggle button that changes the screen to dark-mode when clicked and light-mode when clicked again.
let modebtn = document.querySelector('#mode');
let currMode = "light";
let body = document.querySelector("body");

modebtn.addEventListener("click", () => {
    // console.log("You are trying to change mode");
    if(currMode === "light") {
        currMode = "dark";
        // document.querSelector("body").style.backgroundColor = "black";
        body.classList.add("dark");
        body.classList.remove("light");

    }else {
        currMode = "light";
        // document.querSelector("body").style.backgroundColor = "white";
        body.classList.add("light");
        body.classList.remove("dark");

    }

    console.log(currMode);
});

// let btn = document.querySelector("#btn");
// let text = document.querySelector("#text");

// btn.addEventListener("mouseover", () => {
//     text.innerText = "Hey! Mouse come here";
//     body.style.backgroundColor = "blue";
//     body.style.color = "white";
// });

// btn.addEventListener("mouseout", () => {
//     text.innerText = " ";
//     body.style.backgroundColor = "white";
// });

//Cancelable and preventDefault
let link = document.getElementById("link");

link.addEventListener("click", (e) => {
    console.log("Cancelable?", e.cancelable); 
    if (e.cancelable) {
        e.preventDefault(); 
        console.log("Default action prevented!");
    }
});

//Example of local storage - 
// Store data
// localStorage.setItem("username", "JohnDoe");
// localStorage.setItem("age", "25");

// // Retrieve data
// console.log(localStorage.getItem("username")); // JohnDoe
// console.log(localStorage.getItem("age")); // 25

// // Remove a key
// localStorage.removeItem("age");

// // Check length
// console.log(localStorage.length); // 1

// // Clear all
// // localStorage.clear();

// //Exmaple of session storage -
// // Store data
// sessionStorage.setItem("token", "abcd1234");

// // Retrieve data
// console.log(sessionStorage.getItem("token")); // abcd1234

// // Remove a key
// sessionStorage.removeItem("token");

// // Clear all
// // sessionStorage.clear();

// //Storing objects 
// // let user = {
// //     name: "Alice",
// //     age: 30
// // };

// // Store object
// // localStorage.setItem("user", JSON.stringify(user));

// //sessionStorage.setItem("user", JSON.stringify(user));


// // Retrieve object
// // let retrievedUser = JSON.parse(localStorage.getItem("user"));
// // console.log(retrievedUser.name); // Alice

// let retrievedUser = JSON.parse(sessionStorage.getItem("user"));
// console.log(retrievedUser.name);

// let input = document.getElementById("input");
// let saveLocal = document.getElementById("saveLocal");
// let saveSession = document.getElementById("saveSession");

// // Save to localStorage
// saveLocal.addEventListener("click", () => {
//     localStorage.setItem("data", input.value);
//     alert("Saved to localStorage!");
// });

// // Save to sessionStorage
// saveSession.addEventListener("click", () => {
//     sessionStorage.setItem("data", input.value);
//     alert("Saved to sessionStorage!");
// });

/*
Both localStorage and sessionStorage store data as strings only.

If you store a number, it will be converted to a string automatically.

If you store an object or array, you need to use JSON.stringify to convert it to a string first.

When you retrieve it, it will always come out as a string, so for objects/arrays you use JSON.parse to convert it back.
*/

//Let's Practice -
//Q1 Create a new button element. Give it a text "click me", background color of red and text color of white.Insert the button as the first element inside the body tag.
let mybutton = document.createElement("button");
let mybody = document.querySelector("body");

mybutton.innerText = "click mee";
mybutton.style.backgroundColor = "red";
mybutton.style.color = "white";
mybody.prepend(mybutton);

//Q2 Create a <p> tag in html, give it a class & some styling.Now create a new class in css and try to append this class to the <p> element. 
let para = document.querySelector('p');
//para.getAttribute("class");




















