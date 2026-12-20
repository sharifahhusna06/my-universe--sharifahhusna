// =========================================
// MY UNIVERSE - JAVASCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 01. ACTIVE NAVIGATION MENU
    // =====================================

    const currentPage =
    window.location.pathname.split("/").pop()
    || "portfolio%20interface.html";

    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {

        link.classList.remove("active");
        link.removeAttribute("aria-current");

        const linkPage = new URL(
            link.href
        ).pathname.split("/").pop();

        if (linkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        }

    });


    // =====================================
    // 02. SMOOTH SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]')
        .forEach(function (link) {

            link.addEventListener("click", function (event) {

                const targetID = link.getAttribute("href");

                if (targetID === "#") {

                    event.preventDefault();

                    window.scrollTo({

                        top: 0,
                        behavior: "smooth"

                    });

                    return;

                }

                const target = document.getElementById(
                    targetID.substring(1)
                );

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({

                        behavior: "smooth",
                        block: "start"

                    });

                }

            });

        });


    // =====================================
    // 03. PAGE FADE-IN ANIMATION
    // =====================================

    document.body.classList.add("page-loaded");


    // =====================================
    // 04. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(

        ".bio-banner, " +
        ".biodata-layout, " +
        ".biodata-hobbies, " +
        ".hobby-card, " +
        ".bio-quote, " +
        ".chapter, " +
        ".family-card, " +
        ".education-card, " +
        ".experience-card, " +
        ".gallery-item"

    );

    if ("IntersectionObserver" in window &&
        !window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.08
            }

        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    // =====================================
    // 05. BACK TO TOP BUTTON
    // =====================================

    const backToTop = document.createElement("button");

    backToTop.id = "backToTop";

    backToTop.innerHTML = "↑";

    backToTop.title = "Back to Top";

    backToTop.setAttribute(
        "aria-label",
        "Back to top"
    );

    document.body.appendChild(backToTop);

    function updateScrollButton() {

        if (window.scrollY > 350) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

    window.addEventListener(
        "scroll",
        updateScrollButton
    );

    updateScrollButton();

    backToTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });


    // =====================================
    // 06. IMAGE LIGHTBOX
    // =====================================

    const lightbox = document.createElement("div");

    lightbox.className = "image-lightbox";

    lightbox.innerHTML = `

        <button class="lightbox-close"
                aria-label="Close image">
            &times;
        </button>

        <img id="lightbox-image"
             alt="Enlarged photograph">

        <p id="lightbox-caption"></p>

    `;

    document.body.appendChild(lightbox);

    const lightboxImage =
        document.getElementById("lightbox-image");

    const lightboxCaption =
        document.getElementById("lightbox-caption");

    const closeButton =
        lightbox.querySelector(".lightbox-close");

    let previousFocus = null;

    const photographs = document.querySelectorAll(

        ".biodata-polaroid img, " +
        ".hobby-photo img, " +
        ".portrait img, " +
        ".family-card img, " +
        ".gallery-item img"

    );

    photographs.forEach(function (image) {

        image.style.cursor = "zoom-in";

        image.setAttribute("tabindex", "0");

        function openImage() {

            if (!image.complete || !image.naturalWidth) {
                return;
            }

            previousFocus = document.activeElement;

            lightboxImage.src = image.currentSrc || image.src;

            lightboxImage.alt = image.alt;

            lightboxCaption.textContent = image.alt;

            lightbox.classList.add("open");

            document.body.style.overflow = "hidden";

            closeButton.focus();

        }

        image.addEventListener("click", openImage);

        image.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openImage();

            }

        });

    });

    function closeLightbox() {

        lightbox.classList.remove("open");

        document.body.style.overflow = "";

        if (previousFocus) {

            previousFocus.focus();

        }

    }

    closeButton.addEventListener(
        "click",
        closeLightbox
    );

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            lightbox.classList.contains("open")) {

            closeLightbox();

        }

    });


    // =====================================
    // 07. RANDOM STAR ANIMATION DELAY
    // =====================================

    const stars = document.querySelectorAll(

        ".sparkle, " +
        ".bio-star, " +
        ".banner-star, " +
        ".hobby-decoration"

    );

    stars.forEach(function (star) {

        const randomDelay = Math.random() * 6;

        star.style.animationDelay =

            randomDelay.toFixed(2) + "s";

    });


    // =====================================
    // 08. HOMEPAGE WELCOME MESSAGE
    // =====================================

    const welcomeButton =
        document.getElementById("welcome");

    if (welcomeButton) {

        welcomeButton.addEventListener("click", function () {

            alert(

                "Welcome to My Universe! ✧\n\n" +

                "Thank you for taking the time to explore " +

                "my story, memories and experiences.\n\n" +

                "I hope you enjoy your journey here!"

            );

        });

    }


    // =====================================
    // 09. AUTOMATIC COPYRIGHT YEAR
    // =====================================

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    // =====================================
    // BACKGROUND MUSIC PLAYER
    // =====================================

    const backgroundMusic =
        document.getElementById("background-music");

    const musicToggle =
        document.getElementById("music-toggle");

    const musicStatus =
        document.getElementById("music-status");

    if (backgroundMusic && musicToggle && musicStatus) {

        backgroundMusic.volume = 0.35;

        musicToggle.addEventListener("click", async function () {

            if (backgroundMusic.paused) {

                try {

                    await backgroundMusic.play();

                } catch (error) {

                    musicStatus.textContent = "Unable to play";

                    console.error("Audio error:", error);

                }

            } else {

                backgroundMusic.pause();

            }

        });


        // WHEN MUSIC IS PLAYING

        backgroundMusic.addEventListener("play", function () {

            musicToggle.textContent = "❚❚";

            musicToggle.classList.add("playing");

            musicToggle.setAttribute(
                "aria-label",
                "Pause music"
            );

            musicStatus.textContent = "Now playing";

        });


        // WHEN MUSIC IS PAUSED

        backgroundMusic.addEventListener("pause", function () {

            musicToggle.textContent = "▶";

            musicToggle.classList.remove("playing");

            musicToggle.setAttribute(
                "aria-label",
                "Play music"
            );

            musicStatus.textContent = "Click to play";

        });


        // AUDIO ERROR

        backgroundMusic.addEventListener("error", function () {

            musicStatus.textContent = "Audio unavailable";

        });

    }
    // =====================================
    // 10. WEBSITE READY
    // =====================================

    console.log("My Universe is ready! ✧");

});
