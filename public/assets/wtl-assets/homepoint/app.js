// Show the thank you message 
if (window.location.hash) {
    let hash = window.location.hash.substring(1);
    if (hash == "thankyou") {
        let thankyou = document.getElementById("thank-you");
        thankyou.classList.remove("d-none");
        let hideform = document.getElementById("form-components");
        hideform.classList.add("d-none")
    }
}

// recaptcha filled value marked "true"
function captcha_filled() {
    document.getElementById('recaptcha_filled').value = "1";
}

// recaptcha filled value marked "false"
function captcha_expired() {
    document.getElementById('recaptcha_filled').value = ""
}

// format the phone fields on blur
let phoneFields = document.querySelectorAll('input[type="tel"]');
phoneFields.forEach(fld => {
    fld.addEventListener('blur', function (e) {
        let input = e.target.value;
        let cleaned = ('' + input).replace(/\D/g, '');
        let match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        e.target.value = (match) ? match[1] + '-' + match[2] + '-' + match[3] : input;
    });
});

// toggle the Contact 2 Type field if the user enters an AE
let aeName = document.getElementById('referral-ae-first');
aeName.addEventListener('blur', function (e) {
    let input = e.target.value;
    let contact2Type = document.getElementById('referral_contact2_type');
    contact2Type.value = (input === "") ? "" : "Account Executive";
});

// validate the contact form
const form = document.querySelector('form');
const validate = new window.JustValidate('#contact-form', {
    errorFieldCssClass: 'is-invalid'
});

validate.addField('#referral-company', [
    { rule: 'required', errorMessage: ' ' },
    { rule: 'maxLength', value: 255 }])
    .addField('#referral-first-name', [
        { rule: 'required', errorMessage: ' ' },
        { rule: 'maxLength', value: 255 }])
    .addField('#referral-last-name', [
        { rule: 'required', errorMessage: ' ' },
        { rule: 'maxLength', value: 255 }])
    .addField('#referral-nmls', [
        { rule: 'required', errorMessage: ' ' },
        { rule: 'number', errorMessage: 'Company NMLS is invalid' },
        { rule: 'maxLength', value: 12 }])
    .addField('#referral-email', [
        { rule: 'required', errorMessage: ' ' },
        { rule: 'email', errorMessage: 'Email is invalid' },
        { rule: 'maxLength', value: 80 }])
    .addField('#referral-phone', [
        { rule: 'maxLength', value: 40 },
        { rule: 'customRegexp', value: /\(?([0-9]{3})\)?([ .-]?)([0-9]{3})\2([0-9]{4})/, errorMessage: 'Phone number is invalid' }])
    .addField('#referral-org-nmls', [
        { rule: 'required', errorMessage: ' ' },
        { rule: 'number', errorMessage: 'Originator NMLS is invalid' },
        { rule: 'maxLength', value: 12 }])
    .addField('#company', [
        { rule: 'required', errorMessage: ' ' },
        { rule: 'maxLength', value: 40 }])
    .addField('#first_name', [
        { rule: 'required', errorMessage: ' ' },
        { rule: 'maxLength', value: 40 }])
    .addField('#last_name', [
        { rule: 'required', errorMessage: ' ' },
        { rule: 'maxLength', value: 80 }])
    .addField('#phone', [
        { rule: 'maxLength', value: 40 },
        { rule: 'customRegexp', value: /\(?([0-9]{3})\)?([ .-]?)([0-9]{3})\2([0-9]{4})/, errorMessage: 'Phone number is invalid' }])
    .addField('#project_state', [
        { rule: 'required', errorMessage: ' ' }])
    .addField('#project_details', [
        { rule: 'required', errorMessage: ' ' }])
    // .addField('#recaptcha_filled', [
    //     { rule: 'required', errorMessage: 'reCAPTCHA required' }])
    .onSuccess((event) => {
        form.submit();
    });
