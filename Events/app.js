/* Events => JS interaction with HTML is handled through events that occur when the user or the browser manipulates the page. Ex: when the page loads, its called an event, when user clicks a button its also an event */

//bad way
const secBtn = document.querySelector(".sec-btn");
secBtn.onclick = () => {
  alert("Heman Singh used bad way!");
  console.log("Heman Singh used bad way!");
};

//best way
const bestWay = document.querySelector(".best-way");
/*bestWay.addEventListener("click", function () {
  alert("Heman Singh used best way!");
  console.log("Heman Singh used best way!");
}); 
const bestWayFn = () => {
  alert("Heman Singh used the best way!");
  console.log("Heman Singh used the best way!");
};
bestWay.addEventListener("click", bestWayFn);
*/
bestWay.addEventListener("click", () => {
  alert("Heman Singh used the best way!");
  console.log("Heman Singh used the best way!");
});

// -------------event object-------------
const para = document.querySelector(".para");
para.addEventListener("click", (event) => {
  console.log(event);
});

const form = document.querySelector("form");
const input = document.querySelector("input");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(event);
  console.log(input.value);
});

/*
1. click
2. contextmenu
3. dblclick
4. mousedown
5. mouseenter
6. mouseleave
7. mousemove
8. mouseout
9. mouseover
10. mouseup
*/

let one = document.querySelector(".click");
let two = document.querySelector(".context-menu");
let three = document.querySelector(".dbl-click");
let four = document.querySelector(".mouse-down");
let five = document.querySelector(".mouse-enter");
let six = document.querySelector(".mouse-leave");
let seven = document.querySelector(".mouse-move");
let eight = document.querySelector(".mouse-out");
let nine = document.querySelector(".mouse-over");
let ten = document.querySelector(".mouse-up");

one.addEventListener("click", () => {
  one.classList.toggle("red");
});

two.addEventListener("contextmenu", () => {
  two.classList.toggle("blue");
});

three.addEventListener("dblclick", () => {
  three.classList.toggle("teal");
});

four.addEventListener("mousedown", () => {
  four.classList.toggle("teal");
});

five.addEventListener("mouseenter", () => {
  five.classList.toggle("orange");
});

six.addEventListener("mouseleave", () => {
  six.classList.toggle("purple");
});

seven.addEventListener("mousemove", () => {
  seven.classList.toggle("pink");
});

eight.addEventListener("mouseout", () => {
  eight.classList.toggle("aqua");
});

nine.addEventListener("mouseover", () => {
  nine.classList.toggle("crimson");
});

ten.addEventListener("mouseup", () => {
  ten.classList.toggle("chocolate");
});
