
/* =====================================
   WEXEN - MAIN JAVASCRIPT
   Mobile Menu + WhatsApp + Email
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // 1. MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", (event) => {

            event.stopPropagation();

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        // Close menu when clicking outside
        document.addEventListener("click", (event) => {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });

        // Close menu after clicking navigation links
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            });
        });
    }


    // 2. FOOTER YEAR
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // 3. SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }
                });

            },
            { threshold: 0.12 }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // 4. CONTACT FORM - WHATSAPP + EMAIL

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const submitButton = contactForm.querySelector(
                'button[type="submit"], input[type="submit"]'
            );

            const formData = new FormData(contactForm);

            const name = formData.get("name")?.trim() || "";
            const email = formData.get("email")?.trim() || "";
            const phone = formData.get("phone")?.trim() || "";
            const service = formData.get("service")?.trim() || "";
            const message = formData.get("message")?.trim() || "";


            // CREATE WHATSAPP MESSAGE

            const whatsappMessage = [
                "NEW WEXEN WEBSITE ENQUIRY",
                "",
                `Name: ${name}`,
                `Email: ${email}`,
                `Phone: ${phone}`,
                `Service: ${service}`,
                `Message: ${message}`
            ].join("\n");


            const whatsappURL =
                "https://wa.me/917207893116?text=" +
                encodeURIComponent(whatsappMessage);


            // OPEN WHATSAPP DIRECTLY
            // No about:blank page

            const whatsappWindow = window.open(
                whatsappURL,
                "_blank"
            );


            if (formStatus) {

                formStatus.textContent =
                    whatsappWindow
                        ? "WhatsApp opened! Please send your enquiry."
                        : "Please allow pop-ups to open WhatsApp.";

                formStatus.style.color = "#35d6ff";
            }


            if (submitButton) {

                submitButton.disabled = true;
                submitButton.textContent = "Sending...";
            }


            // EMAIL DATA

            const emailData = {

                name: name,
                email: email,
                phone: phone,
                service: service,
                message: message,

                _subject: "New WEXEN Website Enquiry",
                _replyto: email,
                _template: "table"
            };


            // SEND EMAIL SEPARATELY

            const controller = new AbortController();

            const timeoutId = setTimeout(() => {
                controller.abort();
            }, 15000);


            try {

                const response = await fetch(
                    "https://formsubmit.co/ajax/contact.wexen@gmail.com",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json",
                            "Accept": "application/json"
                        },

                        body: JSON.stringify(emailData),

                        signal: controller.signal
                    }
                );


                const result = await response.json();


                if (
                    !response.ok ||
                    String(result.success) !== "true"
                ) {
                    throw new Error(
                        result.message || "Email submission failed."
                    );
                }


                if (formStatus) {

                    formStatus.textContent =
                        "Email submitted successfully! Please press Send in WhatsApp to complete your enquiry.";

                    formStatus.style.color = "#35d6ff";
                }


            } catch (error) {

                console.error("WEXEN Form Error:", error);


                if (formStatus) {

                    formStatus.textContent =
                        error.name === "AbortError"
                            ? "Email request timed out. Please send your enquiry through WhatsApp."
                            : "Email could not be submitted. Please send your enquiry through WhatsApp.";

                    formStatus.style.color = "#ffb454";
                }


            } finally {

                clearTimeout(timeoutId);

                if (submitButton) {

                    submitButton.disabled = false;
                    submitButton.textContent = "Send Message";
                }
            }

        });
    }


    // 5. SEAMLESS PORTFOLIO CARD DUPLICATION

    document.querySelectorAll(".project-row").forEach(row => {

        if (row.dataset.loopReady === "true") return;

        const originalCards = Array.from(row.children);

        originalCards.forEach(card => {

            const clone = card.cloneNode(true);

            clone.classList.remove("reveal");

            clone.setAttribute("aria-hidden", "true");

            row.appendChild(clone);
        });

        row.dataset.loopReady = "true";
    });

});
