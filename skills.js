
document.addEventListener("DOMContentLoaded", function () {

    const page = document.querySelector(".skills-page");

    if (!page) return;

    page.classList.add("sk-js");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ========================================
       MOBILE NAVIGATION
    ======================================== */

    const menuToggle = document.getElementById("sk-menu-toggle");
    const navLinks = document.getElementById("sk-nav-links");

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("sk-menu-open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("sk-menu-open");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        window.addEventListener("resize", function () {

            if (window.innerWidth > 1100) {
                closeMenu();
            }

        });

    }


    /* ========================================
       SMOOTH SCROLLING
    ======================================== */

    page.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const id = this.getAttribute("href").slice(1);

            if (!id) return;

            const target = document.getElementById(id);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"

                });

            }

        });

    });


    /* ========================================
       ANIMATED SKILL PERCENTAGES
    ======================================== */

    const skillItems = page.querySelectorAll(".sk-skill-item");

    skillItems.forEach(function (item) {

        const rawLevel = Number(item.dataset.level);

        const level = Number.isFinite(rawLevel)
            ? Math.max(0, Math.min(100, rawLevel))
            : 0;

        const progress = item.querySelector(".sk-progress");
        const percentage = item.querySelector(".sk-percentage");

        item.style.setProperty("--level", level + "%");

        if (progress) {

            const label = item.querySelector(
                ".sk-skill-info span:first-child"
            );

            progress.setAttribute("role", "progressbar");

            progress.setAttribute(
                "aria-label",
                label ? label.textContent : "Skill proficiency"
            );

            progress.setAttribute("aria-valuemin", "0");
            progress.setAttribute("aria-valuemax", "100");
            progress.setAttribute("aria-valuenow", String(level));

        }

        if (percentage) {
            percentage.textContent = reducedMotion
                ? level + "%"
                : "0%";
        }

    });


    function animateSkill(item) {

        if (item.classList.contains("sk-animated")) return;

        const rawLevel = Number(item.dataset.level);

        const level = Number.isFinite(rawLevel)
            ? Math.max(0, Math.min(100, rawLevel))
            : 0;

        const percentage = item.querySelector(".sk-percentage");

        item.classList.add("sk-animated");

        if (!percentage) return;

        if (reducedMotion) {

            percentage.textContent = level + "%";
            return;

        }

        const duration = 1500;

        let startTime = null;

        function updatePercentage(currentTime) {

            if (startTime === null) {
                startTime = currentTime;
            }

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentValue = Math.round(
                easedProgress * level
            );

            percentage.textContent = currentValue + "%";

            if (progress < 1) {

                requestAnimationFrame(updatePercentage);

            } else {

                percentage.textContent = level + "%";

            }

        }

        requestAnimationFrame(updatePercentage);

    }


    /* ANIMATE WHEN SKILLS ENTER THE SCREEN */

    if ("IntersectionObserver" in window && !reducedMotion) {

        const skillObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        animateSkill(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.35
            }

        );

        skillItems.forEach(function (item) {

            skillObserver.observe(item);

        });

    } else {

        skillItems.forEach(animateSkill);

    }


    /* ========================================
       SCROLL REVEAL ANIMATION
    ======================================== */

    const revealElements = page.querySelectorAll(".sk-reveal");

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("sk-show");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.08
            }

        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("sk-show");

        });

    }


    /* ========================================
       SOFTWARE LOGO FALLBACK
    ======================================== */

    const toolImages = page.querySelectorAll(".sk-tool-icon img");

    toolImages.forEach(function (image) {

        function showFallback() {

            const container = image.closest(".sk-tool-icon");

            if (container) {

                container.classList.add("sk-logo-missing");

            }

        }

        image.addEventListener("error", showFallback);

        if (image.complete && image.naturalWidth === 0) {

            showFallback();

        }

    });


    /* ========================================
       BACK TO TOP BUTTON
    ======================================== */

    const backToTop = document.getElementById("sk-back-to-top");

    if (backToTop) {

        function updateBackToTop() {

            if (window.scrollY > 300) {

                backToTop.classList.add("sk-visible");

            } else {

                backToTop.classList.remove("sk-visible");

            }

        }

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: reducedMotion ? "auto" : "smooth"

            });

        });

    }

});
