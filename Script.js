const header = document.querySelector("header");
const menuIcon = document.querySelector("#menu-icon");
const navList = document.querySelector(".navlist");

window.addEventListener("scroll", function () {
    header.classList.toggle("sticky", window.scrollY > 100);
});

menuIcon.addEventListener("click", function () {
    menuIcon.classList.toggle("bx-x");
    navList.classList.toggle("open");
});

document.querySelectorAll(".navlist a").forEach((link) => {
    link.addEventListener("click", function () {
        menuIcon.classList.remove("bx-x");
        navList.classList.remove("open");
    });
});