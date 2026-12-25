const exploreButton = document.querySelector(".explore-work");
const contactButton = document.querySelector(".contact-me");

exploreButton?.addEventListener("click", () => {
    document.querySelector("#projects").scrollIntoView({
        behavior: "smooth"
    });
});

contactButton?.addEventListener("click", () => {
    document.querySelector("#contact").scrollIntoView({
        behavior: "smooth"
    });
});