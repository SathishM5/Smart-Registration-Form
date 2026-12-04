
const form = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const bioInput = document.getElementById("bio");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const bioError = document.getElementById("bioError");

const counter = document.getElementById("counter");
const submitBtn = document.getElementById("submitBtn");
const successMessage = document.getElementById("successMessage");

// Validation function
function validateForm() {

    let isNameValid = false;
    let isEmailValid = false;
    let isPasswordValid = false;
    let isBioValid = false;

    // Name validation
    if (nameInput.value.trim() === "") {
        nameError.textContent = "Name is required";
    } else {
        nameError.textContent = "";
        isNameValid = true;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {
        emailError.textContent = "Email is required";
    } else if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email";
    } else {
        emailError.textContent = "";
        isEmailValid = true;
    }

    // Password validation
    if (passwordInput.value === "") {
        passwordError.textContent = "Password is required";
    } else if (passwordInput.value.length < 6) {
        passwordError.textContent =
            "Password must contain at least 6 characters";
    } else {
        passwordError.textContent = "";
        isPasswordValid = true;
    }

    // Bio validation
    if (bioInput.value.trim() === "") {
        bioError.textContent = "Bio is required";
    } else {
        bioError.textContent = "";
        isBioValid = bioInput.value.length <= 200;
    }

    // Enable or disable button
    submitBtn.disabled = !(
        isNameValid &&
        isEmailValid &&
        isPasswordValid &&
        isBioValid
    );
}

// Real-time input validation
nameInput.addEventListener("input", validateForm);
emailInput.addEventListener("input", validateForm);
passwordInput.addEventListener("input", validateForm);
bioInput.addEventListener("input", function() {

    // Update character counter
    counter.textContent =
        `${bioInput.value.length} / 200 characters`;

    validateForm();
});

// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    validateForm();

    if (!submitBtn.disabled) {
        successMessage.textContent =
            "Registration successful!";

        form.reset();

        counter.textContent = "0 / 200 characters";
        submitBtn.disabled = true;
    }
});
