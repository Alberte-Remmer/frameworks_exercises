function likeButton(container) {
  container.innerHTML = `
    <button class="like-btn">🔥 Like <span class="like-count"></span></button>
  `;
  const button = container.querySelector(".like-btn");
  const span = container.querySelector(".like-count");
  let likes = 0;
  button.addEventListener("click", function () {
    likes = likes + 1;
    span.textContent = likes;
    if (likes === 1) {
      button.textContent = `🔥 Like ${likes}`;
    } else {
      button.textContent = `🔥 Likes ${likes}`;
    }
  });
}

document.querySelectorAll(".like-btn-container").forEach(likeButton); //ForEach looper og finder alle de container der hedder like-btn-container og indsætter vores egen knap.
