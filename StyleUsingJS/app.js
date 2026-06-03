const h1 = document.querySelector("h1");
h1.style.color = "yellow";
h1.style.backgroundColor = "crimson";

//practice ques
const container = document.querySelector(".container");
const h2 = document.querySelector(".main-headings");
const subHead = document.querySelector(".sub-headings");
const button = document.querySelector(".btn");

container.style.height = "400px";
container.style.backgroundColor = "teal";
h2.style.color = "crimson";
subHead.style.fontFamily = "sans-serif";
subHead.style.color = "white";
button.style.backgroundColor = "pink";

//createElement
const h3 = document.createElement("h3");
console.log(h3);
h3.textContent = "Hello World";
console.log(h3.textContent);
h3.classList.add("greetings");
console.log(h3);

//appendChild
const body = document.body;
body.appendChild(h3);

//insertBefore
const ul = document.querySelector("ul");
const newLi = document.createElement("li");
newLi.innerText = "I am li tag.";
ul.appendChild(newLi);
const firstLi = document.querySelector("li");
ul.insertBefore(newLi, firstLi);

//insert adjacent element
const firstP = document.querySelector(".para");
const i = document.createElement("i");
i.innerText = "I'm italics";
i.style.color = "skyblue";
firstP.insertAdjacentElement("beforebegin", i);
firstP.insertAdjacentElement("afterbegin", i);
firstP.insertAdjacentElement("beforeend", i);
firstP.insertAdjacentElement("afterend", i);

let section = document.querySelector("section");
const ii = document.createElement("i");
ii.innerText = "I'm italics 2";
ii.style.color = "crimson";
//append & prepend
const span = document.createElement("span");
span.innerText = "Heman2";
span.style.color = "blue";
section.append(ii, span);
section.prepend(ii, span);

//----------------------------
const newList = document.querySelector(".new-list");
const fourth = document.querySelector(".fourth");
newList.removeChild(fourth);
//newList.remove();