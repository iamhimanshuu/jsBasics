//getting elements from DOM
const ratings = document.querySelectorAll(".ratings");
const ratingsContainer = document.querySelector(".ratings-container");
const sendBtn = document.querySelector("#send");
const panel = document.querySelector("#panel");

let selectedRating = "Satisfied";


//Attach events
ratingsContainer.addEventListener("click", (e) => {
  if (e.target.parentNode.classList.contains("rating")) {
    //console.log(e.target.parentNode.classList.contains('rating'));
    e.target.parentNode.classList.add("active");
    selectedRating = e.target.nextElementSibling.innerHTML;

  }
});
/*ratingsContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("active")) {
    //console.log(e.target.parentNode.classList.contains('rating'));
    e.target.classList.add("notActive");
  }
});*/
sendBtn.addEventListener("click", () => {
  panel.innerHTML = `<p class='heart'>❤️</p>
    <strong>Thank You!</strong>
    <br>
    <strong>Feedback : ${selectedRating}</strong>`;
});

