
"use strict";

const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
    const form = getElement("#contact_form");
    const fields = ["name", "email", "phone", "zip", "dob"];

    // Display an error message beside a field.
    const showError = (field, message) => {
        getElement(`#${field}_error`).textContent = message;
    };

    // Clear all previous error messages.
    const clearErrors = () => {
        fields.forEach(field => showError(field, ""));
    };

    // Validate the form when Save is clicked.
    form.addEventListener("submit", event => {
        clearErrors();

        const name = getElement("#name").value.trim();
        const email = getElement("#email").value.trim();
        const phone = getElement("#phone").value.trim();
        const zip = getElement("#zip").value.trim();
        const dob = getElement("#dob").value;

        let isValid = true;

        // Name is required.
        if (name === "") {
            showError("name", "Name is required.");
            isValid = false;
        }

        // At least an email or phone number is required.
        if (email === "" && phone === "") {
            showError("email", "Enter an email or phone number.");
            showError("phone", "Enter an email or phone number.");
            isValid = false;
        }

        // Validate email format if provided.
        if (email !== "" &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showError("email", "Enter a valid email address.");
            isValid = false;
        }

        // Validate phone format if provided.
        if (phone !== "" &&
            !/^\d{3}-\d{3}-\d{4}$/.test(phone)) {
            showError("phone", "Use format nnn-nnn-nnnn.");
            isValid = false;
        }

        // ZIP code must contain exactly five digits.
        if (!/^\d{5}$/.test(zip)) {
            showError("zip", "Enter a valid 5-digit ZIP code.");
            isValid = false;
        }

        // Date of birth is required and must be in the past.
        if (dob === "") {
            showError("dob", "Date of birth is required.");
            isValid = false;
        } else {
            const birthDate = new Date(dob + "T00:00:00");
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (isNaN(birthDate.getTime()) || birthDate >= today) {
                showError("dob", "Enter a date in the past.");
                isValid = false;
            }
        }

        // Prevent submission if any field is invalid.
        if (!isValid) {
            event.preventDefault();
        }
    });

    // Clear errors when Reset is clicked.
    form.addEventListener("reset", () => {
        clearErrors();
    });
});
