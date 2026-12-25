document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll("[data-parallax]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    let ticking = false;

    function updateParallax() {
        const scrollY = window.scrollY;

        elements.forEach((element) => {
            const speed = Number(element.dataset.parallax) || 0;

            const movement = scrollY * speed;

            element.style.transform =
                `translate3d(0, ${movement}px, 0)`;
        });

        ticking = false;
    }

    function requestUpdate() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener("scroll", requestUpdate, {
        passive: true
    });

    updateParallax();
});