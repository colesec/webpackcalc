import "./style.css";

let numDiv = document.createElement("div");
numDiv.classList.add("numDiv");

let numInput1 = document.createElement("input");
numDiv.appendChild(numInput1);

let numInput2 = document.createElement("input");
numDiv.appendChild(numInput2);

document.body.appendChild(numDiv);

let answerSpan = document.createElement("span");
answerSpan.innerText = "Answer: "
document.body.appendChild(answerSpan);

document.addEventListener("keyup", () => {
  let answer = parseInt(numInput1.value) + parseInt(numInput2.value);
  (isNaN(answer))
  ? answerSpan.innerText = `Answer: incorrect input`
  : answerSpan.innerText = `Answer: ${answer}`;
})