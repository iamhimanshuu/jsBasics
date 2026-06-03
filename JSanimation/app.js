const sideBar = document.querySelector(".sideBar");
const btn = document.querySelector(".btn");

btn.addEventListener("click", () => {
  sideBar.classList.toggle("hide");
  btn.classList.toggle('hideBtn');
});
