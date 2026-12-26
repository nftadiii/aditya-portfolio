document.addEventListener("DOMContentLoaded", function () {
    const cursor = document.querySelector('.cursor');
    const links = document.querySelectorAll('.nav-links a');

    document.addEventListener('mousemove', function (e) {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });

    links.forEach(link => {
        link.addEventListener('mouseover', function () {
            cursor.style.background = 'var(--primary-color)';
        });

        link.addEventListener('mouseout', function () {
            cursor.style.background = 'var(--accent-color)';
        });
    });
});
const year = document.getElementById("footer-year");
if (year) year.textContent = new Date().getFullYear();

const backToTop = document.getElementById("back-to-top");
if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}