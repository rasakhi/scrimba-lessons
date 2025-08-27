let saveEl = document.getElementById("save-el");
let countEl = document.getElementById("count-el");
let count = 0;

function increment() {
    count += 1;
    countEl.textContent = count;
}

function save() {
    let presentCount = count + " - ";
    saveEl.textContent += presentCount;
    count = 0;
    countEl.textContent = count;
}