/* ==========================================
   NUTRIVEDA - MAIN JAVASCRIPT
========================================== */

(function () {

    "use strict";

    function initNutriVeda() {

        // Prevent duplicate initialization
        if (window.nutriVedaInitialized) return;

        window.nutriVedaInitialized = true;

        console.log("NutriVeda JavaScript Loaded Successfully");


        /* ==========================================
           01. DOM Elements
        ========================================== */

        const header = document.querySelector(".header");
        const menuToggle = document.getElementById("menuToggle");
        const navLinks = document.getElementById("navLinks");

        const mobileBreakpoint = window.matchMedia(
            "(max-width: 1024px)"
        );


        /* ==========================================
           02. Mobile Navigation
        ========================================== */

        if (menuToggle && navLinks) {

            // Set menu state
            function setMenu(isOpen) {

                navLinks.classList.toggle("open", isOpen);

                menuToggle.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

                menuToggle.setAttribute(
                    "aria-label",
                    isOpen
                        ? "Close navigation"
                        : "Open navigation"
                );

                menuToggle.innerHTML = isOpen
                    ? '<i class="fa-solid fa-xmark"></i>'
                    : '<i class="fa-solid fa-bars"></i>';

            }


            // Open mobile menu
            function openMenu() {

                setMenu(true);

                console.log("Mobile Menu Opened");

            }


            // Close mobile menu
            function closeMenu() {

                setMenu(false);

            }


            // Hamburger button click
            menuToggle.addEventListener("click", function (event) {

                event.stopPropagation();

                if (navLinks.classList.contains("open")) {

                    closeMenu();

                } else {

                    openMenu();

                }

            });


            // Close menu after selecting a navigation link
            navLinks.querySelectorAll("a").forEach(function (link) {

                link.addEventListener("click", function () {

                    closeMenu();

                });

            });


            // Close menu when clicking outside
            document.addEventListener("click", function (event) {

                if (
                    !navLinks.contains(event.target) &&
                    !menuToggle.contains(event.target)
                ) {

                    closeMenu();

                }

            });


            // Close menu using Escape key
            document.addEventListener("keydown", function (event) {

                if (
                    event.key === "Escape" &&
                    navLinks.classList.contains("open")
                ) {

                    closeMenu();

                    menuToggle.focus();

                }

            });


            // Reset menu when switching to desktop
            mobileBreakpoint.addEventListener("change", function (event) {

                if (!event.matches) {

                    closeMenu();

                }

            });


            // Initial menu state
            closeMenu();

        } else {

            console.warn(
                "NutriVeda: Navigation elements not found."
            );

        }


        /* ==========================================
           03. Sticky Header Scroll Effect
        ========================================== */

        if (header) {

            function updateHeader() {

                if (window.scrollY > 50) {

                    header.classList.add("scrolled");

                } else {

                    header.classList.remove("scrolled");

                }

            }

            window.addEventListener(
                "scroll",
                updateHeader,
                { passive: true }
            );

            updateHeader();

        }


        /* ==========================================
           04. Active Navigation Links
        ========================================== */

        function normalizePath(path) {

            return path.replace(/\/+$/, "") || "/";

        }

        const currentPath = normalizePath(
            window.location.pathname
        );

        const navigationLinks = document.querySelectorAll(
            "#navLinks a"
        );

        navigationLinks.forEach(function (link) {

            const linkURL = new URL(
                link.href,
                window.location.origin
            );

            const linkPath = normalizePath(linkURL.pathname);

            const isActive =
                linkURL.origin === window.location.origin &&
                linkPath === currentPath;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "page");

            } else {

                link.removeAttribute("aria-current");

            }

        });


        /* ==========================================
           05. FAQ Accordion
        ========================================== */

        const faqItems = document.querySelectorAll(
            ".ct-faq-item"
        );

        faqItems.forEach(function (item) {

            item.addEventListener("toggle", function () {

                if (item.open) {

                    faqItems.forEach(function (otherItem) {

                        if (otherItem !== item) {

                            otherItem.open = false;

                        }

                    });

                }

            });

        });


        /* ==========================================
           06. Contact Form Success Alerts
        ========================================== */

        const successAlerts = document.querySelectorAll(
            ".contact-alert.success, .ct-alert.success"
        );

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        successAlerts.forEach(function (alert) {

            setTimeout(function () {

                if (reduceMotion) {

                    alert.remove();

                    return;

                }

                alert.style.transition = "opacity 0.5s ease";

                alert.style.opacity = "0";

                setTimeout(function () {

                    alert.remove();

                }, 500);

            }, 5000);

        });


        /* ==========================================
           07. Prevent Empty Placeholder Links
        ========================================== */

        document.querySelectorAll('a[href="#"]').forEach(
            function (link) {

                link.addEventListener("click", function (event) {

                    event.preventDefault();

                });

            }
        );


        /* ==========================================
           08. Contact Form Submit Button
        ========================================== */

        const contactForm = document.querySelector(
            ".ct-form-card form, .contact-form"
        );

        if (contactForm) {

            contactForm.addEventListener("submit", function () {

                const submitButton = contactForm.querySelector(
                    'button[type="submit"]'
                );

                if (submitButton) {

                    submitButton.disabled = true;

                    submitButton.innerHTML = `
                        <i class="fa-solid fa-spinner fa-spin"></i>
                        Sending Message...
                    `;

                    submitButton.style.opacity = "0.7";

                    submitButton.style.cursor = "not-allowed";

                }

            });

        }

    }


    /* ==========================================
       09. Initialize JavaScript
    ========================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initNutriVeda,
            { once: true }
        );

    } else {

        initNutriVeda();

    }

})();