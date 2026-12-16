const detailsButton = document.querySelector("#project-details-button");
const projectDetails = document.querySelector("#project-details");

if (detailsButton && projectDetails) {
    detailsButton.addEventListener("click", () => {
        projectDetails.hidden = !projectDetails.hidden;
        const isOpen = !projectDetails.hidden;

        detailsButton.setAttribute("aria-expanded", String(isOpen));
        detailsButton.textContent = isOpen
            ? "Hide Project Details"
            : "Show Project Details";
    });
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    const fields = [...contactForm.querySelectorAll("[required]")];
    const status = contactForm.querySelector("#form-status");

    function getError(field) {
        if (field.value.trim() === "") {
            return field.dataset.requiredMessage;
        }

        if (field.validity.typeMismatch) {
            return "Enter a valid email address.";
        }

        return "";
    }

    function showError(field, message) {
        const error = document.getElementById(field.getAttribute("aria-describedby"));
        error.textContent = message;

        if (message) {
            field.setAttribute("aria-invalid", "true");
        } else {
            field.removeAttribute("aria-invalid");
        }
    }

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        let firstInvalidField;

        for (const field of fields) {
            const message = getError(field);
            showError(field, message);

            if (message && !firstInvalidField) {
                firstInvalidField = field;
            }
        }

        if (firstInvalidField) {
            status.textContent = "Please fix the fields with errors.";
            firstInvalidField.focus();
        } else {
            status.textContent = "All fields are valid. This is a practice form.";
        }
    });

    contactForm.noValidate = true;
    contactForm.querySelector('button[type="submit"]').disabled = false;

    for (const field of fields) {
        field.addEventListener("input", () => {
            status.textContent = "";

            if (field.hasAttribute("aria-invalid")) {
                showError(field, getError(field));
            }
        });
    }
}
