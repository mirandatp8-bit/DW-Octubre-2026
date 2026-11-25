
// 1.1
const message1 = document.querySelector("#message1");
message1.textContent = "1.1 Hola Mundo!";

//1.2
const message2 = document.querySelector("#message2");
message2.style.color = "red";

//1.3
const message3 = document.querySelector("#message3");
const btnRed = document.querySelector("#btn-red");
const btnBlue = document.querySelector("#btn-blue");

btnRed.addEventListener("click", () => {
  message3.style.color = "red";
});

btnBlue.addEventListener("click", () => {
  message3.style.color = "blue";
});