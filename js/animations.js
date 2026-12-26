
document.addEventListener("DOMContentLoaded", () => {
    // Check GSAP
    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {
        console.error("GSAP or ScrollTrigger is missing.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // HERO ANIMATION
    const heroHeading = document.querySelector("#hero h1");
    const heroSubheading = document.querySelector("#hero h2");

    if (heroHeading) {
        gsap.to(heroHeading, {
            y: -100,
            ease: "none",
            scrollTrigger: {
                trigger: "#hero",
                start: "center center",
                end: "bottom top",
                scrub: 1
            }
        });
    }

    if (heroSubheading) {
        gsap.to(heroSubheading, {
            y: -150,
            ease: "none",
            scrollTrigger: {
                trigger: "#hero",
                start: "center center",
                end: "bottom top",
                scrub: 1
            }
        });
    }

    // ABOUT IMAGE ANIMATION
    const aboutImage = document.querySelector("#about .about-image img");

    if (aboutImage) {
        gsap.to(aboutImage, {
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
                trigger: "#about .about-image",
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });
    }

    // ABOUT HEADING REVEAL
    const aboutHeading = document.querySelector("#about .about-heading");

    if (aboutHeading) {
        gsap.fromTo(
            aboutHeading,
            { opacity: 0, y: 35 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: aboutHeading,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }

    // ABOUT CONTENT REVEAL
    const aboutContent = document.querySelectorAll(
        "#about .about-left, " +
        "#about .about-intro, " +
        "#about .about-interests, " +
        "#about .currently-exploring-box"
    );

    if (aboutContent.length) {
        gsap.fromTo(
            aboutContent,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.9,
                stagger: 0.18,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: "#about",
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }

    // ABOUT PARAGRAPH WORD REVEAL
    document.querySelectorAll("#about .about-intro > p").forEach(paragraph => {
        if (paragraph.dataset.animated === "true") return;

        paragraph.dataset.animated = "true";

        const words = paragraph.textContent.match(/\S+|\s+/g) || [];
        const fragment = document.createDocumentFragment();
        const animatedWords = [];

        words.forEach(word => {
            if (/^\s+$/.test(word)) {
                fragment.appendChild(document.createTextNode(word));
            } else {
                const span = document.createElement("span");
                span.className = "about-word";
                span.textContent = word;
                fragment.appendChild(span);
                animatedWords.push(span);
            }
        });

        paragraph.replaceChildren(fragment);

        gsap.fromTo(
            animatedWords,
            { opacity: 0.15, y: 8 },
            {
                opacity: 1,
                y: 0,
                stagger: 0.025,
                ease: "none",
                scrollTrigger: {
                    trigger: paragraph,
                    start: "top 85%",
                    end: "bottom 45%",
                    scrub: 0.6
                }
            }
        );
    });

    // SKILLS ANIMATION
    const skillCards = document.querySelectorAll("#skills .skill-card");

    if (skillCards.length) {
        gsap.to(skillCards, {
            opacity: 0,
            scrollTrigger: {
                trigger: "#skills",
                start: "center center",
                end: "center top",
                scrub: true
            }
        });
    }

    // PROJECTS ANIMATION
    const projectCards = document.querySelectorAll("#projects .project-card");

    if (projectCards.length) {
        gsap.to(projectCards, {
            opacity: 0,
            scrollTrigger: {
                trigger: "#projects",
                start: "center center",
                end: "center top",
                scrub: true
            }
        });
    }

    // CONTACT ANIMATION
    const contactLinks = document.querySelectorAll("#contact a");

    if (contactLinks.length) {
        gsap.to(contactLinks, {
            opacity: 0,
            scrollTrigger: {
                trigger: "#contact",
                start: "center center",
                end: "center top",
                scrub: true
            }
        });
    }

    // TECHNOLOGY TEXT REVEAL
    const technologyElements = document.querySelectorAll(
        "#tech-stack .tech-heading h2, " +
        "#tech-stack .tech-description"
    );

    technologyElements.forEach(element => {
        if (element.dataset.animated === "true") return;

        element.dataset.animated = "true";

        const words = element.textContent.trim().split(/\s+/);
        const fragment = document.createDocumentFragment();
        const wordSpans = [];

        words.forEach((word, index) => {
            const span = document.createElement("span");
            span.className = "reveal-word";
            span.textContent = word;

            fragment.appendChild(span);
            wordSpans.push(span);

            if (index < words.length - 1) {
                fragment.appendChild(document.createTextNode(" "));
            }
        });

        element.replaceChildren(fragment);

        gsap.fromTo(
            wordSpans,
            { opacity: 0.15, y: 15 },
            {
                opacity: 1,
                y: 0,
                stagger: 0.12,
                ease: "none",
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    end: "bottom 40%",
                    scrub: 1
                }
            }
        );
    });

    // REFRESH SCROLLTRIGGER
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });
});
