console.dir(document);
console.log(document.head);
console.log(document.documentURI);

//accessing elements
// DOM selectors
//getElementsByTagName => h1{}
console.log(document.getElementsByTagName("h1"));
console.log(document.getElementsByTagName("h1").length);
//getElementById => #nameID {}
console.log(document.getElementById("id-1"));
//getElementsByClassName => .className {}
console.log(document.getElementsByClassName("cls"));
//querySelector =>
console.log(document.querySelector("h1"));
console.log(document.querySelector(".cls"));
console.log(document.querySelector("#id-1"));
//querySelectorAll
console.log(document.querySelectorAll("li"));

//storing data in variables
const h1 = document.querySelectorAll("h1");
console.log(h1);

//exercise 1
console.log(document.getElementsByTagName("h4"));
console.log(document.getElementsByClassName("green"));
console.log(document.getElementById("blue"));
console.log(document.querySelector(".yellow#yellow"));
console.log(document.querySelectorAll(".teal"));

//innerText, textContent, innerHTML
const p = document.querySelector("p");
console.log(p.innerText);
console.log(p.textContent);
console.log(p.innerHTML);
//p.innerText = "TextChanged";
//console.log(p);

//classList => allows to check all the classes an element has
const helloWorld = document.querySelector(".styles");
console.log(helloWorld.classList);
const helloHeman = document.querySelector("#classList");
helloHeman.classList.add("styles");
helloHeman.classList.remove("styles");
helloHeman.classList.add("styles");
helloHeman.classList.remove("styles");
helloHeman.classList.toggle("styles");

//getting & setting attributes
const a = document.querySelector("a");
console.log((a.href = "https://www.youtube.com/"));
a.innerText = "Youtube";

const iP = document.querySelector("input");
console.log(iP.value);
console.log(iP.type);
console.log((iP.value = "Bye"));
console.log((iP.value = ""));

//getAttribute(attrName)
console.log(iP.getAttribute("type"));
console.log(iP.getAttribute("placeholder"));

//setAttribute(attrName, value)
console.log(iP.setAttribute("placeholder", "Password"));

//exercise
const anchorTag = document.querySelector("#X");
console.log(anchorTag.getAttribute("href"));
const anchorTag1 = document.querySelector(".a-two");
console.log(anchorTag1.setAttribute("href", "https://www.udemy.com/"));

//siblings
const firstLi = document.querySelector("li");
console.log(firstLi.parentElement);
console.log(firstLi.parentElement.parentElement);
const ul = document.querySelector("ul");
console.log(ul.children);
console.log(ul.children[0]);
console.log((ul.children[1].innerText = "two"));
console.log(ul.children[1]);

//nextElementsibling
console.log(firstLi.nextElementSibling.textContent);
console.log(firstLi.nextElementSibling.nextElementSibling.textContent);

let forthLi = document.querySelector(".fourth");
console.log(forthLi.previousElementSibling.textContent);