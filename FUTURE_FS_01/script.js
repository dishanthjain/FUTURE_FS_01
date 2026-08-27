const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

contactForm.addEventListener("submit", async event => {
    event.preventDefault();

    formMessage.textContent = "";
    formMessage.className = "";

    document.querySelectorAll(".field-error").forEach(error => {
        error.textContent = "";
    });

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    const formData = new FormData(contactForm);

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: formData,
            headers: {
                Accept: "application/json"
            }
        });

        const data = await response.json();

        if (response.ok) {
            formMessage.textContent =
                "Message sent successfully! I'll get back to you soon.";

            formMessage.className = "form-success";

            contactForm.reset();
        } else {

            if (data.errors) {
                data.errors.forEach(error => {

                    const fieldError =
                        document.getElementById(`${error.field}-error`);

                    if (fieldError) {
                        fieldError.textContent = error.message;
                    }
                });
            }

            formMessage.textContent =
                "Something went wrong. Please try again.";

            formMessage.className = "form-error";
        }

    } catch (error) {

        formMessage.textContent =
            "Unable to send the message. Please try again later.";

        formMessage.className = "form-error";
    }

    submitButton.disabled = false;
    submitButton.textContent = "Send Message";
});


const sections = document.querySelectorAll("section");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${currentSection}`
        ) {
            link.classList.add("active");
        }
    });
});


const animatedElements = document.querySelectorAll(
    ".about-card, .stat-card, .skill-card, .project-card, .certificate-card, .education-card, .contact-info, .contact-form, .social-card"
);

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.1
    }
);

animatedElements.forEach(element => {

    element.classList.add("hidden");

    observer.observe(element);
});