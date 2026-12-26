document.addEventListener("DOMContentLoaded", () => {

    // CHECK GSAP
    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {
        console.error("GSAP or ScrollTrigger is missing.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // HERO ANIMATION
    gsap.to("#hero h1", {
        y: -100,
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "center center",
            end: "bottom top",
            scrub: 1
        }
    });

    gsap.to("#hero h2", {
        y: -150,
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "center center",
            end: "bottom top",
            scrub: 1
        }
    });

    // ABOUT IMAGE ANIMATION
    const aboutImage = document.querySelector(
        "#about .about-image img"
    );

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

    // ABOUT HEADING
    const aboutHeading = document.querySelector(
        "#about .about-heading"
    );

    if (aboutHeading) {
        gsap.fromTo(
            aboutHeading,
            {
                opacity: 0,
                y: 25
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power2.out",
                immediateRender: false,
                scrollTrigger: {
                    trigger: "#about",
                    start: "top 85%",
                    once: true
                }
            }
        );
    }

    // ABOUT CONTENT - RELIABLE VISIBILITY
    const aboutLeft = document.querySelector(
        "#about .about-left"
    );

    const aboutRight = document.querySelector(
        "#about .about-right"
    );

    const aboutContent = [
        aboutLeft,
        aboutRight
    ].filter(Boolean);

    if (aboutContent.length) {

        gsap.set(aboutContent, {
            opacity: 1,
            visibility: "visible",
            y: 0
        });

        gsap.from(aboutContent, {
            opacity: 0,
            y: 25,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#about",
                start: "top 80%",
                once: true
            }
        });
    }

    // ABOUT PARAGRAPH - NORMAL TEXT VISIBILITY
    const aboutParagraphs = document.querySelectorAll(
        "#about .about-intro > p"
    );

    aboutParagraphs.forEach(paragraph => {
        paragraph.style.opacity = "1";
        paragraph.style.visibility = "visible";
    });

    // ABOUT INTEREST CARDS
    gsap.set(
        "#about .interest-card, #about .currently-exploring-box",
        {
            opacity: 1,
            visibility: "visible"
        }
    );

    // SKILLS
    gsap.to("#skills .skill-card", {
        opacity: 0,
        scrollTrigger: {
            trigger: "#skills",
            start: "center center",
            end: "center top",
            scrub: true
        }
    });

    // PROJECTS
    gsap.to("#projects .project-card", {
        opacity: 0,
        scrollTrigger: {
            trigger: "#projects",
            start: "center center",
            end: "center top",
            scrub: true
        }
    });

    // CONTACT
    gsap.to("#contact a", {
        opacity: 0,
        scrollTrigger: {
            trigger: "#contact",
            start: "center center",
            end: "center top",
            scrub: true
        }
    });

    // TECH STACK TEXT REVEAL
    document.querySelectorAll(
        "#tech-stack .tech-heading h2, #tech-stack .tech-description"
    ).forEach(element => {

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
                fragment.appendChild(
                    document.createTextNode(" ")
                );
            }
        });

        element.replaceChildren(fragment);

        gsap.fromTo(
            wordSpans,
            {
                opacity: 0.15,
                y: 15
            },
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

    // REFRESH SCROLL TRIGGER
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

});