
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       01. PAGE CHECK
    ====================================== */

    if (!document.body.classList.contains("sitemap-page")) {

        return;

    }


    /* =====================================
       02. GET ELEMENTS
    ====================================== */

    const backToTop = document.getElementById(
        "map-back-to-top"
    );

    const footerTop = document.getElementById(
        "map-footer-top"
    );


    /* =====================================
       03. REDUCED MOTION PREFERENCE
    ====================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =====================================
       04. SCROLL TO TOP FUNCTION
    ====================================== */

    function scrollToTop() {

        window.scrollTo({

            top: 0,

            behavior: reducedMotion.matches
                ? "instant"
                : "smooth"

        });

    }


    /* =====================================
       05. SHOW OR HIDE BACK TO TOP
    ====================================== */

    function updateBackToTop() {

        if (!backToTop) {

            return;

        }

        backToTop.hidden = window.scrollY < 300;

    }

    window.addEventListener(

        "scroll",

        updateBackToTop,

        { passive: true }

    );

    updateBackToTop();


    /* =====================================
       06. BACK TO TOP BUTTON
    ====================================== */

    if (backToTop) {

        backToTop.addEventListener(

            "click",

            scrollToTop

        );

    }


    /* =====================================
       07. FOOTER BACK TO TOP LINK
    ====================================== */

    if (footerTop) {

        footerTop.addEventListener(

            "click",

            function (event) {

                event.preventDefault();

                scrollToTop();

            }

        );

    }


    /* =====================================
       08. WEBSITE READY
    ====================================== */

    console.log("My Universe Site Map is ready ✧");

});
