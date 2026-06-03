//keyboard events
const input = document.querySelector("input");
input.addEventListener("keypress", () => {
    console.log("key pressed!")
});
input.addEventListener("keyup", () => {
    console.log("key up!")
});
input.addEventListener("keydown", () => {
    console.log("key down!")
});

//Useful properties & methods
input.addEventListener("keypress", (e) => {
    console.log(e.charCode);
    console.log(e.code);
    console.log(e.ctrlKey);
    console.log(e.shiftKey);
    console.log(e.key);
    
});

