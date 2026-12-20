
document.addEventListener("DOMContentLoaded", function () {

    const page = document.querySelector(".contact-page");

    if (!page) return;


    /* ====================================
       01. MOBILE NAVIGATION
    ==================================== */

    const menuToggle = document.getElementById(
        "con-menu-toggle"
    );

    const navLinks = document.getElementById(
        "con-nav-links"
    );

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent = isOpen ? "×" : "☰";

        });


        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.textContent = "☰";

            });

        });

    }


    /* ====================================
       02. MESSAGE CHARACTER COUNTER
    ==================================== */

    const message = document.getElementById(
        "con-message"
    );

    const characterCount = document.getElementById(
        "con-character-count"
    );

    function updateCounter() {

        if (!message || !characterCount) return;

        const currentLength = message.value.length;

        characterCount.textContent = currentLength;

        if (currentLength >= 950) {

            characterCount.style.color = "#852f2b";

        } else {

            characterCount.style.color = "";

        }

    }

    if (message && characterCount) {

        message.addEventListener(
            "input",
            updateCounter
        );

        updateCounter();

    }


    /* ====================================
       03. CONTACT FORM ELEMENTS
    ==================================== */

    const form = document.getElementById("con-form");

    const sendButton = document.getElementById(
        "con-send-button"
    );

    const formStatus = document.getElementById(
        "con-form-status"
    );

    const nameInput = document.getElementById(
        "con-name"
    );

    const emailInput = document.getElementById(
        "con-email"
    );

    const subjectInput = document.getElementById(
        "con-subject"
    );


    /* ====================================
       04. DISPLAY FORM STATUS
    ==================================== */

    function showStatus(text, type) {

        if (!formStatus) return;

        formStatus.hidden = false;

        formStatus.textContent = text;

        formStatus.classList.remove(
            "success",
            "error"
        );

        if (type) {

            formStatus.classList.add(type);

        }

    }


    /* ====================================
       05. FORM SUBMISSION
    ==================================== */

    if (form && sendButton && formStatus) {

        const originalButtonContent = sendButton.innerHTML;

        form.addEventListener("submit", async function (event) {

            event.preventDefault();

            formStatus.hidden = true;


            /* CHECK REQUIRED FIELDS */

            if (

                !nameInput.value.trim() ||

                !emailInput.value.trim() ||

                !subjectInput.value.trim() ||

                !message.value.trim()

            ) {

                showStatus(

                    "Please complete all the required fields.",

                    "error"

                );

                return;

            }


            /* CHECK EMAIL VALIDITY */

            if (!form.checkValidity()) {

                form.reportValidity();

                return;

            }


            /* CHECK FORMSPREE CONFIGURATION */

            const formEndpoint = form.getAttribute("action");

            if (

                !formEndpoint ||

                formEndpoint.includes("YOUR_FORM_ID")

            ) {

                showStatus(

                    "The contact form is not connected yet. Your message has not been sent.",

                    "error"

                );

                return;

            }


            /* DISPLAY LOADING STATE */

            sendButton.disabled = true;

            sendButton.textContent = "Sending your message...";

            showStatus(

                "Please wait while your message is being sent.",

                ""

            );


            /* SEND FORM TO FORMSPREE */

            try {

                const formData = new FormData(form);

                const response = await fetch(formEndpoint, {

                    method: "POST",

                    body: formData,

                    headers: {

                        "Accept": "application/json"

                    }

                });


                /* SUCCESSFUL SUBMISSION */

                if (response.ok) {

                    showStatus(

                        "Thank you for your message! Your message has been successfully submitted. ✧",

                        "success"

                    );

                    form.reset();

                    updateCounter();

                } else {

                    showStatus(

                        "Your message could not be sent. Please try again later.",

                        "error"

                    );

                }

            } catch (error) {

                showStatus(

                    "Unable to connect. Please check your internet connection and try again.",

                    "error"

                );

                console.error(

                    "Contact form error:",

                    error

                );

            } finally {

                sendButton.disabled = false;

                sendButton.innerHTML = originalButtonContent;

            }

        });

    }


    /* ====================================
       06. BACK TO TOP FUNCTION
    ==================================== */

    const backToTop = document.getElementById(
        "con-back-to-top"
    );

    const footerTop = document.getElementById(
        "con-footer-top"
    );

    function scrollToTop() {

        const reducedMotion = window.matchMedia(

            "(prefers-reduced-motion: reduce)"

        ).matches;

        window.scrollTo({

            top: 0,

            behavior: reducedMotion ? "auto" : "smooth"

        });

    }


    /* SHOW BUTTON AFTER SCROLLING */

    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.hidden = window.scrollY < 300;

    }

    if (backToTop) {

        window.addEventListener(

            "scroll",

            updateBackToTop,

            { passive: true }

        );

        backToTop.addEventListener(

            "click",

            scrollToTop

        );

        updateBackToTop();

    }


    /* FOOTER BACK TO TOP */

    if (footerTop) {

        footerTop.addEventListener("click", function (event) {

            event.preventDefault();

            scrollToTop();

        });

    }


    /* ====================================
       07. SMOOTH SCROLLING
    ==================================== */

    document.querySelectorAll(
        '.contact-page a[href^="#"]'
    ).forEach(function (link) {

        if (link === footerTop) return;

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId === "#") {

                event.preventDefault();

                scrollToTop();

                return;

            }

            const target = document.getElementById(

                targetId.substring(1)

            );

            if (target) {

                event.preventDefault();

                const reducedMotion = window.matchMedia(

                    "(prefers-reduced-motion: reduce)"

                ).matches;

                target.scrollIntoView({

                    behavior: reducedMotion ? "auto" : "smooth",

                    block: "start"

                });

            }

        });

    });


    /* ====================================
       08. WEBSITE READY
    ==================================== */

    console.log("My Universe Contact is ready ✧");

});
