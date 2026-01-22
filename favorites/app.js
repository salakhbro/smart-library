const favoritesBox = document.querySelector(".favorits");
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function renderFavorites() {
  favoritesBox.innerHTML = "";

  favorites.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <div class="book-image">
        <div class="ico-ns">
          <i class="fa-solid fa-heart heart" data-index="${index}"></i>
          <i class="fa-solid fa-bag-shopping"></i>
        </div>
        <img src="${book.img}" class="book-seventy-one">
      </div>
      <div class="book-info">
        <div class="ikiqay-p">
          <p>${book.title}</p>
          <p class="prices">${book.price}</p>
        </div>
      </div>
    `;

    favoritesBox.appendChild(card);
  });
}

renderFavorites();

favoritesBox.addEventListener("click", (e) => {
  if (e.target.classList.contains("heart")) {
    const index = e.target.dataset.index;

    favorites.splice(index, 1);
    localStorage.setItem("favorites", JSON.stringify(favorites));

    renderFavorites();
  }
});

e.target.style.color = "red";