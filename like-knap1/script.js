const button = document.querySelector("button");
const span = document.querySelector("span");
let likes = 0;

button.addEventListener("click", function () {
  likes = likes + 1;
  span.textContent = likes;

  if (likes === 1) {
    button.textContent = "🔥 Like " + span.textContent;
  } else {
    button.textContent = "🔥 Likes " + span.textContent;
  }
});
