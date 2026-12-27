document.addEventListener("DOMContentLoaded", () => {

    /* ===== 1. MENU TOGGLE ===== */
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("navLinks");

    if (toggle && menu) {
        function closeMenu() {
            menu.classList.remove("active");
            toggle.classList.remove("active");
            toggle.setAttribute("aria-expanded", "false");
        }

        function openMenu() {
            menu.classList.add("active");
            toggle.classList.add("active");
            toggle.setAttribute("aria-expanded", "true");
        }

        toggle.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();

            if (menu.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        menu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (e) => {
            if (!menu.contains(e.target) && !toggle.contains(e.target)) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeMenu();
        });
    }

    /* ===== 2. EXPLORE WORK ===== */
    const exploreBtn = document.querySelector(".explore-work");
    const projectsSection = document.querySelector("#projects");

    if (exploreBtn && projectsSection) {
        exploreBtn.addEventListener("click", () => {
            projectsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    }

    /* ===== 3. BACK TO TOP ===== */
    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ===== 4. FOOTER YEAR ===== */
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ===== 5. CONTACT FORM COOLDOWN ===== */
    const form = document.querySelector(".contact-form form");

    if (form) {
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        const storageKey = "portfolio_contact_last_submit";
        const cooldown = 60 * 1000;

        function updateButton() {
            const lastSubmit = Number(localStorage.getItem(storageKey) || 0);
            const remaining = cooldown - (Date.now() - lastSubmit);

            if (remaining > 0) {
                button.disabled = true;
                button.textContent =
                    `PLEASE WAIT ${Math.ceil(remaining / 1000)}s`;
            } else {
                button.disabled = false;
                button.textContent = originalText;
            }
        }

        form.addEventListener("submit", (event) => {
            const lastSubmit = Number(localStorage.getItem(storageKey) || 0);

            if (Date.now() - lastSubmit < cooldown) {
                event.preventDefault();
                alert("Please wait before sending another message.");
                updateButton();
                return;
            }

            localStorage.setItem(storageKey, Date.now().toString());
            button.disabled = true;
        });

        updateButton();
        setInterval(updateButton, 1000);
    }

    /* ===== 6. SCROLL REVEAL ===== */
    const revealTargets = document.querySelectorAll(
        ".section-head, .about-left, .about-intro, .about-interests, " +
        ".tech-card, .project-card, .contact-form, .interest-card"
    );

    if ("IntersectionObserver" in window && revealTargets.length) {
        revealTargets.forEach((el) => el.classList.add("reveal"));

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        revealTargets.forEach((el) => observer.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add("in-view"));
    }

    /* ===== 7. SCROLL-LETTER REVEAL ===== */
    const paragraph = document.querySelector(".reveal-text");

    if (
        paragraph &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        const words = paragraph.textContent.match(/\S+|\s+/g) || [];
        const fragment = document.createDocumentFragment();
        const wordSpans = [];

        words.forEach((word) => {
            if (/^\s+$/.test(word)) {
                fragment.appendChild(document.createTextNode(word));
            } else {
                const span = document.createElement("span");
                span.className = "reveal-word";
                span.textContent = word;
                fragment.appendChild(span);
                wordSpans.push(span);
            }
        });

        paragraph.replaceChildren(fragment);

        function updateWords() {
            const rect = paragraph.getBoundingClientRect();
            const vh = window.innerHeight;
            const start = vh * 0.9;
            const end = vh * 0.35;
            const progress = Math.min(
                1,
                Math.max(0, (start - rect.top) / (start - end))
            );

            const count = Math.floor(progress * wordSpans.length);

            wordSpans.forEach((span, i) => {
                if (i < count) {
                    span.style.opacity = "1";
                    span.style.transform = "translateY(0)";
                } else {
                    span.style.opacity = "0.15";
                    span.style.transform = "translateY(8px)";
                }
            });
        }

        let ticking = false;

        window.addEventListener(
            "scroll",
            () => {
                if (!ticking) {
                    requestAnimationFrame(() => {
                        updateWords();
                        ticking = false;
                    });
                    ticking = true;
                }
            },
            { passive: true }
        );

        window.addEventListener("resize", updateWords);
        window.addEventListener("load", updateWords);
        updateWords();
    }

    /* ===== 8. HERO WORD ENTRANCE ===== */
    const heroWords = document.querySelectorAll(".hero-title .word");

    if (heroWords.length) {
        heroWords.forEach((word, i) => {
            word.style.opacity = "0";
            word.style.transform = "translateY(30px)";
            word.style.transition =
                `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`;

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    word.style.opacity = "1";
                    word.style.transform = "translateY(0)";
                });
            });
        });
    }

    /* ===== 9. CUSTOM CURSOR ===== */
    (function initCursor() {
        if (window.matchMedia("(hover: none), (pointer: coarse)").matches) {
            return;
        }

        const dot = document.createElement("div");
        dot.className = "cursor-dot";

        const ring = document.createElement("div");
        ring.className = "cursor-ring";

        document.body.appendChild(dot);
        document.body.appendChild(ring);

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        let dotX = mouseX;
        let dotY = mouseY;

        let ringX = mouseX;
        let ringY = mouseY;

        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animate() {
            dotX += (mouseX - dotX) * 0.85;
            dotY += (mouseY - dotY) * 0.85;

            ringX += (mouseX - ringX) * 0.16;
            ringY += (mouseY - ringY) * 0.16;

            dot.style.transform =
                `translate3d(${dotX - 3.5}px, ${dotY - 3.5}px, 0)`;
            ring.style.transform =
                `translate3d(${ringX - 19}px, ${ringY - 19}px, 0)`;

            requestAnimationFrame(animate);
        }

        animate();

        const interactive = document.querySelectorAll(
            "a, button, input, textarea, .project-card, .tech-card, .interest-card"
        );

        interactive.forEach((el) => {
            el.addEventListener("mouseenter", () => {
                ring.classList.add("hover");
            });

            el.addEventListener("mouseleave", () => {
                ring.classList.remove("hover");
            });
        });
    })();

});