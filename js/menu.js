
document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.getElementById("menuToggle");
    const links = document.getElementById("navLinks");

    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {

        const opened = links.classList.toggle("active");

        toggle.textContent = opened ? "×" : "☰";

        toggle.setAttribute("aria-expanded", opened);

        toggle.setAttribute(
            "aria-label",
            opened ? "Close navigation menu" : "Open navigation menu"
        );

    });

    links.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            links.classList.remove("active");

            toggle.textContent = "☰";

            toggle.setAttribute("aria-expanded", "false");

        });

    });

});
