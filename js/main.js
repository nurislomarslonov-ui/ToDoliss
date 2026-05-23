// let input = document.querySelector("#input"),
//     btn = document.querySelector("button"),
//     lists = document.querySelector("ul"),
//     title = document.querySelector("h1");

// btn.addEventListener("click", () => {

//     if (!input.value) return

//     let li = document.createElement("li"),
//         span = document.createElement("span"),
//         button = document.createElement("button")

//     span.textContent = input.value
//     button.textContent = "X"

//     li.append(span, button)
//     lists.append(li)

// })






let input = document.querySelector("input"),
    btn = document.querySelector("button"),
    lists = document.querySelector("ul");

btn.addEventListener("click", () => {

    if (input.value == "") return;

    let li = document.createElement("li"),
        span = document.createElement("span"),
        button = document.createElement("button");

    span.innerText = input.value;
    button.innerText = "Delete";

    li.appendChild(span);
    li.appendChild(button);
    lists.appendChild(li);

    input.value = "";

    button.addEventListener("click", () => {
        li.remove();
    });

});
