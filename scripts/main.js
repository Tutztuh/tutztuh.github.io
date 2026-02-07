// const listItems = document.querySelectorAll("li")

// function toggleDone(e) {
//     if (!e.target.className) {
//         e.target.className = "done";
//     } else {
//         e.target.className = "";
//     }
// }

// listItems.forEach((item) => {
//     item.addEventListener("click", toggleDone);
// });

// const myHeading = document.querySelector("h1");
// myHeading.textContent = "Hello world!";

const myImg = document.querySelector("img");

myImg.addEventListener("click", () => {
    const mySrc = myImg.getAttribute("src")
    if (mySrc === "images/firefox-logo-504437740.png") {
        myImg.setAttribute("src", "images/firefox-old-logo.png")
    } else {
        myImg.setAttribute("src", "images/firefox-logo-504437740.png");
    }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
    const myName = prompt("Please enter your name.");
    if (!myName) {
        setUserName();
    } else {
        localStorage.setItem("name", myName);
        myHeading.textContent = `Mozilla is cool, ${myName}`;
    }
}

if (!localStorage.getItem("name")) {
    setUserName();
} else {
const storedName = localStorage.getItem("name");
myHeading.textContent = `Mozilla is cool, ${storedName}`;
}

myButton.addEventListener("click", () => {
    setUserName();
})