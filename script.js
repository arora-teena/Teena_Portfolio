// Navbar shadow
window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.boxShadow =
            "0 4px 25px rgba(0,0,0,0.25)";
    } else {
        nav.style.boxShadow = "none";
    }

});

// Hero fade in
window.addEventListener("load", () => {

    const heroTitle =
        document.getElementById("hero-title");

    heroTitle.style.opacity = "0";
    heroTitle.style.transform =
        "translateY(20px)";

    setTimeout(() => {

        heroTitle.style.transition =
            "all 1s ease";

        heroTitle.style.opacity = "1";
        heroTitle.style.transform =
            "translateY(0)";

    }, 200);

});

// Scroll reveal cards
const cards = document.querySelectorAll(
    ".project-card, .design-card, .exp-card"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform =
                    "translateY(0)";
            }

        });

    },
    {
        threshold: 0.2
    }
);

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform =
        "translateY(40px)";
    card.style.transition =
        "all 0.8s ease";

    observer.observe(card);

});