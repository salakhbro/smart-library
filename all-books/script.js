const hearts = document.querySelectorAll(".iconss .fa-heart");

hearts.forEach((heart) => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("fa-solid");
    heart.classList.toggle("fa-regular");
    heart.style.color = "red";

    const bookCard = heart.closest(".book-card");

    const img = bookCard.querySelector("img").src;
    const title = bookCard.querySelector("p").innerText;
    const price = bookCard.querySelector(".price").innerText;

    const book = { img, title, price };

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.some(item => item.title === title);
    if (!exists) {
      favorites.push(book);
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }
  });
});


const bookInfo = {
  "Ikiqay": "Bu kitob hayot mazmuni, baxt va uzoq umr sirlari haqida. Inson qanday qilib xotirjam va mazmunli yashashi mumkinligini o'rgatadi.",

  "Anna Karenina": "Sevgi, jamiyat bosimi va insoniy tanlovlar haqida klassik roman. Ayol qalbidagi ichki kurash va muhabbatning murakkabligi yoritiladi.",

  "1984": "Totalitar jamiyat haqidagi ogohlantiruvchi asar. Inson erkinligi, nazorat va fikrni boshqarish xavfini ko'rsatadi.",

  "Animal Farm": "Siyosiy satira. Hokimiyat va adolatsizlik hayvonlar orqali tasvirlanadi, chuqur ma'noga ega.",

  "white nights": "Yolg'izlik va sokin sevgi haqida lirik hikoya. Qahramonning ichki his-tuyg'ulari va orzulari tasvirlanadi.",

  "White nights": "Yolg'izlik va sokin sevgi haqida lirik hikoya. Qahramonning ichki his-tuyg'ulari va orzulari tasvirlanadi.",

  "The Idiot": "Beg'uborlik va jamiyat o'rtasidagi ziddiyat haqida falsafiy roman. Inson pokligi jamiyatda qanday qabul qilinishi ko'rsatiladi.",

  "THe Idiot": "Beg'uborlik va jamiyat o'rtasidagi ziddiyat haqida falsafiy roman. Inson pokligi jamiyatda qanday qabul qilinishi ko'rsatiladi."
};

const modal = document.getElementById("bookModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

document.querySelectorAll(".book-image img").forEach(img => {
  img.addEventListener("click", (e) => {
    const title =
      e.target.parentElement.querySelector("p").innerText;

    modalTitle.innerText = title;
    modalDesc.innerText =
      bookInfo[title] || "Bu kitob hayot va inson tafakkuri haqida qiziqarli fikrlar beradi.";

    modal.classList.add("active");
  });
});

modal.addEventListener("click", (e) => {
  if (e.target.classList.contains("book-modal") ||
      e.target.classList.contains("close")) {
    modal.classList.remove("active");
  }
});
