const sad_btn = document.querySelector("#sad");
const angry_btn = document.querySelector("#angry");
const confused_btn = document.querySelector("#confused");
const think_btn = document.querySelector("#think");
const image = document.querySelector("#img");
sad_btn.addEventListener("click", () => {
  image.src = "./sad.png";
});
angry_btn.addEventListener("click", () => {
  image.src = "./angry.png";
});
confused_btn.addEventListener("click", () => {
  image.src = "./confused.png";
});
think_btn.addEventListener("click", () => {
  image.src = "./think.png";
});
