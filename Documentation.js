/*What is the window object?

In browsers, the window object represents the browser window.

It is the global object in client-side JavaScript.

All global variables, functions, and objects become properties of window.

var a = 10;
function hello() {
  console.log("Hello");
}

console.log(window.a);       // 10
console.log(window.hello()); // "Hello"
Everything declared globally becomes a property of window.

Why do we use the window object?

To access global variables and functions

To control browser behavior (alerts, prompts, navigation)

To work with browser features (timers, screen info, location, storage)

Important Properties of window
Property	Description	Example
window.document	Access HTML DOM	console.log(window.document.title)
window.location	Get/change current URL	window.location.href = "https://example.com"
window.navigator	Info about browser	console.log(navigator.userAgent)
window.screen	Info about screen	console.log(screen.width)
window.innerWidth / innerHeight	Browser viewport size	console.log(window.innerWidth)
window.localStorage	Persistent storage	localStorage.setItem('key', 'value')
window.sessionStorage	Session storage	sessionStorage.setItem('key', 'value')
4️⃣ Important Methods of window
Method	Description	Example
alert()	Show alert popup	window.alert("Hello!")
confirm()	Show OK/Cancel dialog	window.confirm("Are you sure?")
prompt()	Input box popup	window.prompt("Enter name:")
open()	Open new window/tab	window.open("https://example.com")
close()	Close current window	window.close()
setTimeout()	Run code after delay	setTimeout(() => console.log("Hi"), 1000)
setInterval()	Run code repeatedly	setInterval(() => console.log("Ping"), 1000)
clearTimeout() / clearInterval()	Stop timers	clearTimeout(timerId)
5️⃣ Global Object Behavior

In browsers, window is the global object.

this at the top level refers to window:

console.log(this); // window


var variables → properties of window:

var x = 5;
console.log(window.x); // 5


let and const → not added to window:

let y = 10;
const z = 20;

console.log(window.y); // undefined
console.log(window.z); // undefined

-> Key Points to Remember

window = global object in browsers.

All global variables/functions (var & function declaration) are part of window.

Useful for:

Browser control (alert, location, navigator)

Timers (setTimeout, setInterval)

Storage (localStorage, sessionStorage)

let & const are not attached to window.

this at global scope = window.

In oneLine - 

The window object represents the browser window and acts as the global object. It provides access to the DOM, browser information, timers, storage, navigation, and popup dialogs. All global variables and function declarations are properties of window (except let/const).*/

/*
DOM - Full of html code is access by js.
All html code in js as object and object within document and document is sub object of window.

Definition: -
When a web page is loaded, the browser creates a DOM of the page.

console.dir(window.document) -> shows all properties and methods.

console.log treat specially dom elements.

Document is a representation of html code.Model of html and name is document.

It shows tree like structure.

All nodes are object.

Basically - html ko js k andar access krne ka way hai DOM.
*/

/*
Properties of DOM manipulation - get and set prop

tagName: return tags for element nodes.
innerText: return the text content of the element and all its children.
innerHTML: returns the plain text or HTML contents in the element.
textContent: returns textual content even for hidden elements.
*/

/*
In the DOM (Document Object Model), everything in an HTML page is represented as nodes. The three most important types you asked about are Text, Comment, and Element nodes.

1. DOM Element

An element node represents an HTML tag.

Example
<p>Hello World</p>


<p> is an element

Elements can have:

attributes (class, id, etc.)

child nodes (text, other elements, comments)

Common element nodes
<div>, <p>, <h1>, <span>, <body>, <html>

2. DOM Text

A text node represents the text inside an element.

Example
<p>Hello World</p>


DOM structure:

<p>   ← element node
 └── "Hello World"  ← text node


⚠️ Important:

Even spaces and line breaks are text nodes

Text nodes do not have child nodes

3. DOM Comment

A comment node represents an HTML comment.

Example
<!-- This is a comment -->
<p>Hello</p>


DOM structure:

<!-- This is a comment -->  ← comment node
<p>                        ← element node


Comments are not displayed on the page

JavaScript can still access them
*/

/*
All Dom Properties - 
1. firstChild

Returns the first child node of an element

It can be:

text

comment

element

Example
<div id="box">
  Hello
  <p>Paragraph</p>
</div>

box.firstChild


➡ Result: Text node ("Hello" or whitespace)

2. lastChild

Returns the last child node

Can also be text, comment, or element

box.lastChild


➡ Result: Text node (newline/space after <p>)

3. firstElementChild

Returns the first child that is an element only

Ignores text and comments

box.firstElementChild


➡ Result: <p>Paragraph</p>

4. lastElementChild

Returns the last element child only

box.lastElementChild


➡ Result: <p>Paragraph</p>

5. parentNode

Returns the parent node of an element

document.getElementById("box").parentNode


➡ Result: <body>

6. parentElement

Same as parentNode, but returns element only

box.parentElement


➡ Result: <body>

7. childNodes

Returns all child nodes

Includes:

text

comments

elements

box.childNodes


➡ Result: NodeList(5) (text + p + text)

8. children

Returns only element nodes

box.children


➡ Result: HTMLCollection(1) → <p>

9. nextSibling

Returns the next node (text/comment/element)

box.firstChild.nextSibling


➡ Result: may be a text node

10. nextElementSibling

Returns the next element only

box.firstElementChild.nextElementSibling


➡ Result: null (if no next element)

11. previousSibling

Returns the previous node

12. previousElementSibling

Returns the previous element only

Quick Difference Table (Very Important)
Property	Includes Text?	Includes Comment?	Elements Only?
firstChild	✅	✅	❌
lastChild	✅	✅	❌
childNodes	✅	✅	❌
children	❌	❌	✅
firstElementChild	❌	❌	✅
nextSibling	✅	✅	❌
nextElementSibling	❌	❌	✅
*/


/*
Array methods - 
1. forEach - forEach() is an array method used to loop through each element of an array.
example - 
let fruits = ["apple", "banana", "mango"];

fruits.forEach(function(value, index, array) {
  console.log("Value:", value);
  console.log("Index:", index);
  console.log("Array:", array);
});



*/