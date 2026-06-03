//getting elements from DOM
let form = document.querySelector("form");
let input = document.querySelector("input");
let toDos = document.querySelector(".toDos");

getToDo = (value) => {
  //creatring new elements
  let toDo = document.createElement("div");
  let texEl = document.createElement("span");

  //setting values and styles
  texEl.innerHTML = value;

  //append our element to DOM
  toDo.appendChild(texEl);
  let closeEl = document.createElement("span");
  closeEl.innerHTML = "&times;";
  closeEl.classList.add("delete");

  //attach events
  closeEl.addEventListener("click", (e) => {
    toDos.removeChild(toDo);
  });
  toDo.appendChild(closeEl);
  toDo.classList.add("toDo");
  return toDo;
};
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let value = input.value;
  if (!value.trim()) return;
  toDos.appendChild(getToDo(value));
  input.value = "";
});
