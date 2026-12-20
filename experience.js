
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const menuToggle = document.querySelector(".exp-menu-toggle");
    const navLinks = document.querySelector(".exp-nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "×" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            });

        });

    }


    /* =====================================
       VIEW EXPERIENCES BUTTON
    ===================================== */

    const experienceButtons =
        document.querySelectorAll(".exp-read-more");

    experienceButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".exp-activity-card");

            if (!card) return;

            const extraContent =
                card.querySelector(".exp-extra-content");

            if (!extraContent) return;

            const isExpanded =
                button.getAttribute("aria-expanded") === "true";

            extraContent.hidden = isExpanded;

            button.setAttribute("aria-expanded", !isExpanded);

            button.textContent = isExpanded
                ? "View Experiences ↓"
                : "Hide Experiences ↑";

        });

    });


    /* =====================================
       IMAGE POPUP
    ===================================== */

    const imageButtons =
        document.querySelectorAll(".exp-image-button");

    const imageModal =
        document.getElementById("exp-image-modal");

    const modalImage =
        document.getElementById("exp-modal-image");

    const modalCaption =
        document.getElementById("exp-modal-caption");

    const closeModal =
        document.querySelector(".exp-modal-close");

    let lastImageButton = null;


    if (imageModal && modalImage && modalCaption) {

        imageButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const image = button.querySelector("img");

                if (!image || !image.complete || image.naturalWidth === 0) {
                    return;
                }

                lastImageButton = button;

                modalImage.src = image.currentSrc || image.src;

                modalImage.alt = image.alt;

                modalCaption.textContent = image.alt;

                imageModal.showModal();

                document.body.style.overflow = "hidden";

            });

        });


        if (closeModal) {

            closeModal.addEventListener("click", function () {

                imageModal.close();

            });

        }


        /* CLOSE POPUP WHEN CLICKING OUTSIDE */

        imageModal.addEventListener("click", function (event) {

            if (event.target === imageModal) {

                const rect = imageModal.getBoundingClientRect();

                const outside =
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom;

                if (outside) {
                    imageModal.close();
                }

            }

        });


        /* RESTORE SCROLLING AFTER CLOSING POPUP */

        imageModal.addEventListener("close", function () {

            document.body.style.overflow = "";

            if (lastImageButton) {
                lastImageButton.focus();
            }

        });

    }


    /* =====================================
       SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements =
        document.querySelectorAll(".exp-reveal");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        document.body.classList.add("exp-js-ready");

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.05
            }

        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    }


    /* =====================================
       BACK TO TOP BUTTON
    ===================================== */

    const backToTop =
        document.getElementById("exp-back-to-top");

    if (backToTop) {

        function updateBackToTop() {

            if (window.scrollY > 400) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        }

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        updateBackToTop();

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: reducedMotion ? "auto" : "smooth"

            });

        });

    }

});
