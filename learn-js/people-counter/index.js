let countEl = document.getElementById("count-el");
let count = 0;

function increment() {
    count = count + 1;
    countEl.innerText = count;
}

function save() {
    console.log(count);
}

let name = "Michael";
let greeting = "Hi, my name is ";
let myGreeting = greeting + name;

console.log(myGreeting);