
document.addEventListener("DOMContentLoaded", () => {
    // Create cursor elements
    const cursor = document.createElement("div");
    cursor.className = "cursor";

    const follower = document.createElement("div");
    follower.className = "cursor-follower";

    document.body.appendChild(follower);
    document.body.appendChild(cursor);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let followerX = mouseX;
    let followerY = mouseY;

    // Track mouse position
    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    // Smooth follower animation
    function animateCursor() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;

        follower.style.left = `${followerX}px`;
        follower.style.top = `${followerY}px`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Enlarge cursor on interactive elements
    const interactiveElements = document.querySelectorAll(
        "a, button, .project-card, input, textarea"
    );

    interactiveElements.forEach((element) => {
        element.addEventListener("mouseenter", () => {
            follower.classList.add("hover");
        });

        element.addEventListener("mouseleave", () => {
            follower.classList.remove("hover");
        });
    });
});
