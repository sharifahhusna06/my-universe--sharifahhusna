
document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       GALLERY PAGE — MY UNIVERSE
    ======================================== */

    const page = document.querySelector(".gallery-page");

    if (!page) return;


    /* ========================================
       1. MOBILE NAVIGATION
    ======================================== */

    const menuToggle = document.getElementById("gal-menu-toggle");
    const navLinks = document.getElementById("gal-nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("gal-menu-open");

            navLinks.classList.toggle("open", isOpen);

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("gal-menu-open", "open");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }


    /* ========================================
       2. CATEGORY FILTER
    ======================================== */

    const filterButtons = document.querySelectorAll(".gal-filter");

    const photoCards = document.querySelectorAll(".gal-photo-card");

    const photoGrid = document.getElementById("gal-photo-grid");

    const photoCount = document.getElementById("gal-photo-count");

    const gridDividers = document.querySelectorAll(".gal-grid-divider");

    const collectionLabel = document.querySelector(
        ".gal-archive-info span:first-child"
    );

    const categoryNames = {

        all: "THE PERSONAL COLLECTION",

        personal: "THE PERSONAL COLLECTION",

        family: "THE FAMILY COLLECTION",

        friends: "THE FRIENDSHIP COLLECTION",

        campus: "THE CAMPUS COLLECTION",

        leisure: "THE LIFE & LEISURE COLLECTION"

    };


    function filterPhotos(category) {

        let count = 0;


        /* SHOW OR HIDE PHOTOS */

        photoCards.forEach(function (card) {

            const cardCategory = card.dataset.category;

            const isVisible =
                category === "all" ||
                cardCategory === category;

            card.hidden = !isVisible;

            card.style.display = isVisible ? "" : "none";

            if (isVisible) {
                count++;
            }

        });


        /* SHOW OR HIDE DECORATIVE DIVIDERS */

        gridDividers.forEach(function (divider) {

            divider.hidden = category !== "all";

            divider.style.display =
                category === "all" ? "" : "none";

        });


        /* UPDATE GRID LAYOUT */

        if (photoGrid) {

            photoGrid.classList.toggle(
                "gal-filtered",
                category !== "all"
            );

            photoGrid.classList.toggle(
                "gal-friends-filter",
                category === "friends"
            );

        }


        /* UPDATE PHOTO COUNTER */

        if (photoCount) {

            photoCount.textContent =
                count + (count === 1
                    ? " PHOTOGRAPH"
                    : " PHOTOGRAPHS");

        }


        /* UPDATE COLLECTION LABEL */

        if (collectionLabel) {

            collectionLabel.textContent =
                "✧ " + (
                    categoryNames[category] ||
                    "THE MEMORY COLLECTION"
                );

        }

    }


    /* FILTER BUTTON CLICK */

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (filter) {

                filter.classList.remove("active");

                filter.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");

            filterPhotos(selectedCategory);

        });

    });


    /* DEFAULT CATEGORY */

    filterPhotos("all");


    /* ========================================
       3. IMAGE POP-UP / LIGHTBOX
    ======================================== */

    const imageModal = document.getElementById("gal-image-modal");

    const modalImage = document.getElementById("gal-modal-image");

    const modalCaption = document.getElementById("gal-modal-caption");

    const modalCounter = document.getElementById("gal-modal-counter");

    const imageClose = document.getElementById("gal-image-close");

    const prevImage = document.getElementById("gal-prev-image");

    const nextImage = document.getElementById("gal-next-image");

    const photoButtons = document.querySelectorAll(".gal-photo-button");

    let visiblePhotos = [];

    let currentIndex = 0;


    /* DISPLAY SELECTED PHOTO */

    function showPhoto(index) {

        if (!modalImage || visiblePhotos.length === 0) return;

        currentIndex =
            (index + visiblePhotos.length) %
            visiblePhotos.length;

        const selectedButton = visiblePhotos[currentIndex];

        const selectedImage = selectedButton.querySelector("img");

        const selectedCard = selectedButton.closest(".gal-photo-card");

        if (!selectedImage) return;


        /* DISPLAY ORIGINAL IMAGE */

        modalImage.src =
            selectedImage.currentSrc || selectedImage.src;

        modalImage.alt =
            selectedImage.alt || "Gallery photograph";


        /* DISPLAY PHOTO CAPTION */

        if (modalCaption) {

            const caption = selectedCard
                ? selectedCard.querySelector(".gal-photo-caption h3")
                : null;

            modalCaption.textContent = caption
                ? caption.textContent
                : selectedImage.alt;

        }


        /* DISPLAY PHOTO NUMBER */

        if (modalCounter) {

            modalCounter.textContent =
                (currentIndex + 1) +
                " / " +
                visiblePhotos.length;

        }


        /* HIDE ARROWS IF ONLY ONE PHOTO */

        if (prevImage) {

            prevImage.disabled = visiblePhotos.length <= 1;

        }

        if (nextImage) {

            nextImage.disabled = visiblePhotos.length <= 1;

        }

    }


    /* OPEN PHOTO POP-UP */

    photoButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            if (!imageModal || !modalImage) return;


            /* ONLY INCLUDE VISIBLE PHOTOS */

            visiblePhotos = Array.from(photoButtons).filter(
                function (photoButton) {

                    const card = photoButton.closest(".gal-photo-card");

                    return card &&
                           !card.hidden &&
                           card.style.display !== "none";

                }
            );


            /* FIND SELECTED PHOTO */

            currentIndex = visiblePhotos.indexOf(button);

            if (currentIndex < 0) return;

            showPhoto(currentIndex);


            /* OPEN MODAL */

            if (!imageModal.open) {

                imageModal.showModal();

            }

            document.body.style.overflow = "hidden";

        });

    });


    /* PREVIOUS PHOTO */

    if (prevImage) {

        prevImage.addEventListener("click", function () {

            showPhoto(currentIndex - 1);

        });

    }


    /* NEXT PHOTO */

    if (nextImage) {

        nextImage.addEventListener("click", function () {

            showPhoto(currentIndex + 1);

        });

    }


    /* CLOSE IMAGE POP-UP */

    function closeImageModal() {

        if (imageModal && imageModal.open) {

            imageModal.close();

        }

    }

    if (imageClose) {

        imageClose.addEventListener("click", closeImageModal);

    }


    /* CLICK OUTSIDE TO CLOSE */

    if (imageModal) {

        imageModal.addEventListener("click", function (event) {

            if (event.target === imageModal) {

                const rect = imageModal.getBoundingClientRect();

                const outside =
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom;

                if (outside) {

                    closeImageModal();

                }

            }

        });


        /* RESTORE SCROLLING AFTER CLOSING */

        imageModal.addEventListener("close", function () {

            document.body.style.overflow = "";

        });

    }


    /* KEYBOARD NAVIGATION */

    document.addEventListener("keydown", function (event) {

        if (!imageModal || !imageModal.open) return;

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            showPhoto(currentIndex - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            showPhoto(currentIndex + 1);

        }

        if (event.key === "Escape") {

            closeImageModal();

        }

    });


    /* ========================================
       4. VIDEO POP-UP / FILM COLLECTION
    ======================================== */

    const videoModal = document.getElementById("gal-video-modal");

    const modalVideo = document.getElementById("gal-modal-video");

    const videoTitle = document.getElementById("gal-video-title");

    const videoClose = document.getElementById("gal-video-close");

    const videoButtons = document.querySelectorAll(".gal-video-button");


    /* OPEN VIDEO */

    videoButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            if (!videoModal || !modalVideo) return;

            const videoSource = button.dataset.video;

            const title = button.dataset.title;

            if (!videoSource) return;


            /* LOAD SELECTED VIDEO */

            modalVideo.src = videoSource;

            modalVideo.load();


            /* DISPLAY VIDEO TITLE */

            if (videoTitle) {

                videoTitle.textContent = title || "My Memories";

            }


            /* OPEN VIDEO MODAL */

            if (!videoModal.open) {

                videoModal.showModal();

            }

            document.body.style.overflow = "hidden";


            /* AUTOMATICALLY PLAY VIDEO */

            const playPromise = modalVideo.play();

            if (playPromise !== undefined) {

                playPromise.catch(function () {

                    // User can press the play button manually.

                });

            }

        });

    });


    /* CLOSE VIDEO */

    function closeVideoModal() {

        if (videoModal && videoModal.open) {

            videoModal.close();

        }

    }

    if (videoClose) {

        videoClose.addEventListener("click", closeVideoModal);

    }


    /* STOP VIDEO AFTER CLOSING */

    if (videoModal) {

        videoModal.addEventListener("close", function () {

            if (modalVideo) {

                modalVideo.pause();

                modalVideo.removeAttribute("src");

                modalVideo.load();

            }

            document.body.style.overflow = "";

        });


        /* CLICK OUTSIDE VIDEO TO CLOSE */

        videoModal.addEventListener("click", function (event) {

            if (event.target === videoModal) {

                const rect = videoModal.getBoundingClientRect();

                const outside =
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom;

                if (outside) {

                    closeVideoModal();

                }

            }

        });

    }


    /* ========================================
       5. SMOOTH SCROLLING
    ======================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetID = link.getAttribute("href");

                if (targetID === "#") {

                    event.preventDefault();

                    window.scrollTo({

                        top: 0,

                        behavior: reducedMotion ? "auto" : "smooth"

                    });

                    return;

                }

                const target = document.getElementById(
                    targetID.slice(1)
                );

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({

                        behavior: reducedMotion ? "auto" : "smooth",

                        block: "start"

                    });

                }

            });

        }
    );


    /* ========================================
       6. BACK TO TOP BUTTON
    ======================================== */

    const backToTop = document.getElementById("gal-back-to-top");

    if (backToTop) {

        function updateBackToTop() {

            const isVisible = window.scrollY > 300;

            backToTop.classList.toggle("gal-visible", isVisible);

            backToTop.classList.toggle("show", isVisible);

            backToTop.style.opacity = isVisible ? "1" : "0";

            backToTop.style.visibility =
                isVisible ? "visible" : "hidden";

            backToTop.style.pointerEvents =
                isVisible ? "auto" : "none";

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


    /* ========================================
       7. FOOTER BACK TO TOP
    ======================================== */

    const footerTop = document.getElementById("gal-footer-top");

    if (footerTop) {

        footerTop.addEventListener("click", function (event) {

            event.preventDefault();

            window.scrollTo({

                top: 0,

                behavior: reducedMotion ? "auto" : "smooth"

            });

        });

    }


    /* ========================================
       8. SCROLL REVEAL ANIMATION
    ======================================== */

    const revealElements = document.querySelectorAll(".gal-reveal");

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "gal-show",
                            "visible"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.1
            }

        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("gal-show", "visible");

        });

    }


    /* ========================================
       GALLERY LOADED SUCCESSFULLY
    ======================================== */

    console.log("My Universe Gallery is ready ✧");

});
