
document.addEventListener("DOMContentLoaded", () => {

    // 1. Button click animation
    const buttons = document.querySelectorAll(".btn, button");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            button.classList.add("clicked");

            setTimeout(() => {
                button.classList.remove("clicked");
            }, 250);
        });
    });


    // 2. Project card hover interaction
    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach((card) => {
        card.addEventListener("mousemove", (event) => {
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });


    // 3. Interactive glow effect
    const glowElements = document.querySelectorAll(".glow-effect");

    glowElements.forEach((element) => {
        element.addEventListener("mousemove", (event) => {
            const rect = element.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            element.style.setProperty("--x", `${x}px`);
            element.style.setProperty("--y", `${y}px`);
        });
    });


    // 4. Mobile navigation toggle
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    // 5. Copy email interaction
    const copyEmail = document.querySelector(".copy-email");

    if (copyEmail) {
        copyEmail.addEventListener("click", async () => {
            const email = copyEmail.dataset.email;

            if (!email) return;

            try {
                await navigator.clipboard.writeText(email);

                const originalText = copyEmail.textContent;
                copyEmail.textContent = "Email Copied!";

                setTimeout(() => {
                    copyEmail.textContent = originalText;
                }, 1500);
            } catch (error) {
                console.error("Could not copy email:", error);
            }
        });
    }


    // 6. Project card click interaction
    projectCards.forEach((card) => {
        card.addEventListener("click", (event) => {
            if (event.target.closest("a, button")) return;

            const link = card.querySelector("a");

            if (link) {
                window.open(link.href, "_blank", "noopener,noreferrer");
            }
        });
    });


    // 7. Scroll to top button
    const scrollTopButton = document.querySelector(".scroll-top");

    if (scrollTopButton) {
        scrollTopButton.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        window.addEventListener("scroll", () => {
            scrollTopButton.classList.toggle(
                "visible",
                window.scrollY > 400
            );
        }, { passive: true });
    }

});
