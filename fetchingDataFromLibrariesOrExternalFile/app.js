console.log(fetch("text.txt"));
//callback
//new Promise
//async / await

//.text() => returns promise if resolved will return text representation of body

//fetch API promise only rejects when we have network error(not in other cases)

fetch("./text.txt")
  .then((res) => res.text())
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

fetch("text.txt")
  .then((res) => {
    if (!res.ok) throw Error(res.statusText);
    return res.text();
  })
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

const res = document.querySelector(".results");
async function renderData() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw Error(response.statusText);
    const data = await response.json();
    res.textContent = data.age;
    // res.textContent = data;
  } catch (error) {
    console.log(error);
  }
}
renderData();

const btn = document.querySelector(".btn");
btn.addEventListener("click", makeRequest);

function makeRequest() {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => {
      if (!res.ok) new Error(res.statusText);
      return res.json();
    })
    .then((data) => {
        //for all posts
        let output = document.querySelector('.all-posts');
        data.forEach(element => {
            output.innerHTML += 
            `<div> (ID) : ${element.id}</div>
            <div> (Title) : ${element.title}</div>
            <div> (ID) : ${element.body}</div>`;
        });
        
        //  for single post 
        //   document.querySelector(".id").innerHTML = data.id;
        //   document.querySelector(".title").innerHTML = data.title;
        //   document.querySelector(".body").innerHTML = data.body;
    })
    .catch((err) => console.log(err));
}
