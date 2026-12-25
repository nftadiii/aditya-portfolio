
document.addEventListener("DOMContentLoaded", () => {

    // Check GSAP
    if (typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined") {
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
    gsap.fromTo("#about .about-heading",
        {
            opacity: 0,
            y: 35
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#about .about-heading",
                start: "top 90%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // ABOUT CONTENT REVEAL
    gsap.fromTo(
        "#about .about-left, #about .about-intro, #about .about-interests, #about .about-focus",
        {
            opacity: 0,
            y: 30
        },
        {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.18,
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#about .about-grid",
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );

    // ABOUT PARAGRAPH WORD REVEAL
    const paragraphs = document.querySelectorAll(
        "#about .about-intro > p"
    );

    paragraphs.forEach(paragraph => {

        if (paragraph.dataset.animated === "true") return;

        paragraph.dataset.animated = "true";

        const words = paragraph.textContent.match(/\S+|\s+/g) || [];
        const fragment = document.createDocumentFragment();
        const animatedWords = [];

        words.forEach(word => {

            if (/^\s+$/.test(word)) {
                fragment.appendChild(document.createTextNode(word));
                return;
            }

            const span = document.createElement("span");
            span.className = "about-word";
            span.textContent = word;

            fragment.appendChild(span);
            animatedWords.push(span);

        });

        paragraph.replaceChildren(fragment);

        gsap.fromTo(animatedWords,
            {
                opacity: 0.15,
                y: 8
            },
            {
                opacity: 1,
                y: 0,
                stagger: 0.025,
                ease: "none",
                scrollTrigger: {
                    trigger: paragraph,
                    start: "top 85%",
                    end: "bottom 45%",
                    scrub: 0.6,
                    invalidateOnRefresh: true
                }
            }
        );

    });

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


/* TEXT REVEAL ON SCROLL */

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
            fragment.appendChild(document.createTextNode(" "));
        }
    });

    element.replaceChildren(fragment);

    gsap.fromTo(wordSpans,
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



    // Refresh after all animations are registered
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

});
