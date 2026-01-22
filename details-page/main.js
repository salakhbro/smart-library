  const heart = document.getElementById("heart");

  heart.addEventListener("click", () => {
    heart.classList.toggle("active");
    heart.classList.toggle("fa-solid");
    heart.classList.toggle("fa-regular");
  });
  