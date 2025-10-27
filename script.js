const form = document.getElementById("registrationForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const successMessage = document.getElementById("successMessage");
form.addEventListener("submit", function (e) {
 e.preventDefault(); // Prevent form submission

let isValid = true;
 // Clear previous errors

usernameError.textContent = "";
 emailError.textContent = "";
 passwordError.textContent = "";
 confirmPasswordError.textContent = "";
 successMessage.textContent = "";
 // Username validation
 if (username.value.trim().length < 3) {
 usernameError.textContent = "Username must be at least 3 characters";
 isValid = false;
 }
 // Email validation (simple regex)
 const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 if (!emailPattern.test(email.value.trim())) {
 emailError.textContent = "Please enter a valid email";
 isValid = false;
 }
 // Password validation
 if (password.value.length < 6) {
 passwordError.textContent = "Password must be at least 6 characters";
 isValid = false;
 }
 // Confirm password validation
 if (password.value !== confirmPassword.value) {
 confirmPasswordError.textContent = "Passwords do not match";
 isValid = false;
 }
 if (isValid) {
 successMessage.textContent = "Registration successful!";
 form.reset();
 }
}