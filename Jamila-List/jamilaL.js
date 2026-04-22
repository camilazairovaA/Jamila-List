const form = document.createElement("form");
const input = document.createElement("input");
const button = document.createElement("button");
const siyahi = document.createElement("div");

button.innerText = "Əlavə et";
form.appendChild(input);
form.appendChild(button);

document.body.appendChild(form);
document.body.appendChild(siyahi);
form.onsubmit = function (e) {
    e.preventDefault();

    if (input.value.trim() === "") return;

    const tapsiriq = document.createElement("div");
    const metn = document.createElement("span");
    metn.innerText = input.value;
    const doneBtn = document.createElement("button");
    doneBtn.innerText = "Done";
    doneBtn.onclick = function () {
        metn.style.textDecoration = "line-through";
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.onclick = function () {
        tapsiriq.remove();
    };
    tapsiriq.appendChild(metn);
    tapsiriq.appendChild(doneBtn);
    tapsiriq.appendChild(deleteBtn);
    siyahi.appendChild(tapsiriq);
    input.value = "";
};