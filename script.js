// Navbar shadow on scroll

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 2px 20px rgba(0,0,0,0.3)";
    } else {
        nav.style.boxShadow = "none";
    }

});

// Fade animation on load

const cards = document.querySelectorAll(
    ".project-card, .design-card, .exp-card"
);

cards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    setTimeout(() => {
        card.style.transition = "0.6s";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    }, index * 200);

});