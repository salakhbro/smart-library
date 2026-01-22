const sendBtn = document.querySelector(".send-btn");

sendBtn.addEventListener("click", () => {
    console.log("Xabaringiz yuborildi : )");

})

// const faMenu = document.querySelector(".fa-bars")

// faMenu.addEventListener("click", () => {
//     console.log("salom menu");

// });



const menuIcon = document.getElementById("menuIcon");
const navLinks = document.querySelector(".navlinks");

menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
