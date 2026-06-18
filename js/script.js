const form = document.querySelector(".page-form");
const input = document.querySelector(".form-input");
const errorDesktop = document.querySelector(".error-message-desktop");
const errorMobile = document.querySelector(".error-message-mobile");


function getCurrentError() {
    if (window.innerWidth <= 424) {
        return errorMobile;
    }

    return errorDesktop;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError() {
    input.classList.add("error");
    
    getCurrentError().classList.add("error");

    input.setAttribute("aria-invalid", "true");
    // input.setAttribute("aria-describedby", "email-error");
}

function hideError() {
    input.classList.remove("error");
    errorDesktop.classList.remove("error");
    errorMobile.remove("error");

    input.setAttribute("aria-invalid", "false");
    // input.removeAttribute("aria-describedby");
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = input.value.trim();

    if(!isValidEmail(email)){
        showError();
        return;
    }

    hideError();
    input.value = "";
});