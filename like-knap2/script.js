const likeButton = () => {
  // Opretter et div-element og indsætter HTML med template literal
  const container = document.createElement("div");
  container.innerHTML = `
    <button class="like-btn">🔥 Like <span class="like-count"></span></button>
  `;

  // Finder knap og tæller i containeren
  const button = container.querySelector(".like-btn");
  const span = container.querySelector(".like-count");
  let likes = 0;

  // Event listener til knappen
  button.addEventListener("click", function () {
    likes = likes + 1;
    span.textContent = likes;
    if (likes === 1) {
      button.textContent = `🔥 Like ${likes}`;
    } else {
      button.textContent = `🔥 Likes ${likes}`;
    }
  });

  document.body.appendChild(container); // Tilføjer knappen direkte til body - appendChild gør, at et element bliver en del af siden og vises i browseren.
};

// Nu kan jeg tilføje flere knapper ved at kalde funktionen flere gange:
likeButton();
likeButton();
