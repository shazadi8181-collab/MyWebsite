document.addEventListener("DOMContentLoaded", () => {

    // Loading screen
    window.addEventListener("load", () => {
        setTimeout(() => {
            document.getElementById("loader")?.classList.add("hide");
        }, 700);
    });

    // Scroll reveal
    const revealElements = document.querySelectorAll(
        ".section, .project-card, .hero-content, .profile"
    );

    revealElements.forEach(element => element.classList.add("reveal"));

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => observer.observe(element));

    // Custom cursor for desktop
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const cursor = document.createElement("div");
        cursor.className = "custom-cursor";
        document.body.appendChild(cursor);

        document.addEventListener("mousemove", event => {
            cursor.style.left = event.clientX + "px";
            cursor.style.top = event.clientY + "px";
        });

        document.querySelectorAll("a, button").forEach(element => {
            element.addEventListener("mouseenter", () => {
                cursor.classList.add("hover");
            });

            element.addEventListener("mouseleave", () => {
                cursor.classList.remove("hover");
            });
        });
    }

});