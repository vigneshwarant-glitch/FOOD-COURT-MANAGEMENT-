/* ---------------- FORM TOGGLE ---------------- */

const loginFormBox = document.getElementById("loginForm");
const registerFormBox = document.getElementById("registerForm");

const showRegisterBtn = document.getElementById("showRegisterBtn");
const showLoginBtn = document.getElementById("showLoginBtn");

showRegisterBtn.addEventListener("click", () => {
    loginFormBox.style.display = "none";
    registerFormBox.style.display = "block";
});

showLoginBtn.addEventListener("click", () => {
    registerFormBox.style.display = "none";
    loginFormBox.style.display = "block";
});
/* ---------------- SHORTCUT ---------------- */

const $ = id => document.getElementById(id);

/* ---------------- OBJECT (PDF CONCEPT) ---------------- */

const elements = {
    loginForm: $("loginFormElement"),
    registerForm: $("registerFormElement"),

    loginEmail: $("loginEmail"),
    loginPassword: $("loginPassword"),

    regName: $("regName"),
    regEmail: $("regEmail"),
    regPassword: $("regPassword"),
    regConfirm: $("regConfirm"),

    captchaText: $("captchaText"),
    captchaInput: $("captchaInput"),
    refreshCaptcha: $("refreshCaptcha"),

    otpBox: $("otpBox"),
    otpInput: $("otpInput"),
    verifyOtpBtn: $("verifyOtpBtn")
};

/* ---------------- VARIABLES ---------------- */

let captchaValue = "";
let generatedOTP = "";

/* ---------------- FUNCTIONS ---------------- */

const isValidEmail = (email = "") =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isStrongPassword = (password = "") =>
    password.length >= 6;




/* ---------------- REGISTER ---------------- */

elements.registerForm.addEventListener("submit", e => {

    e.preventDefault();

    const user = {
        name: elements.regName.value.trim(),
        email: elements.regEmail.value.trim(),
        password: elements.regPassword.value
    };

    if (!user.name) return alert("Name required");

    if (!isValidEmail(user.email))
        return alert("Invalid email");

    if (!isStrongPassword(user.password))
        return alert("Password must be 6 characters");

    if (user.password !== elements.regConfirm.value)
        return alert("Passwords not match");

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful ✅");

    elements.registerForm.reset();

    /* Automatically go to login page */

    loginFormBox.style.display = "block";
    registerFormBox.style.display = "none";

});


/* ---------------- CAPTCHA ---------------- */

const generateCaptcha = () => {

    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    const arr = Array.from({ length: 6 });

    captchaValue = arr
        .map(() => chars[Math.floor(Math.random() * chars.length)])
        .join("");

    elements.captchaText.innerText = captchaValue;
};

elements.refreshCaptcha.addEventListener("click", generateCaptcha);

window.onload = generateCaptcha;


/* ---------------- OTP ---------------- */

const sendOTP = (callback) => {

    generatedOTP =
        Math.floor(100000 + Math.random() * 900000);

    alert(`Your OTP is ${generatedOTP}`);

    callback();
};


/* ---------------- LOGIN ---------------- */

elements.loginForm.addEventListener("submit", e => {

    e.preventDefault();

    const storedUser =
        JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        alert("Register first");
        return;
    }

    if (
        elements.loginEmail.value === storedUser.email &&
        elements.loginPassword.value === storedUser.password
    ) {

        if (elements.captchaInput.value !== captchaValue) {

            alert("Wrong Captcha");

            generateCaptcha();

            return;
        }

        sendOTP(() => {

            elements.otpBox.style.display = "block";

        });

    }

    else {

        alert("Invalid login");

    }

});


/* ---------------- OTP VERIFY ---------------- */

elements.verifyOtpBtn.addEventListener("click", () => {

    const userOTP = elements.otpInput.value;

    if (userOTP == generatedOTP) {

        alert("Login Successful");

    }

    else {

        alert("Wrong OTP");

    }

});


/* ---------------- ARRAY METHOD DEMO (PDF) ---------------- */

const sampleUsers = [
    { name: "Ram", age: 20 },
    { name: "Hari", age: 25 },
    { name: "Siva", age: 18 }
];

/* map() */

const names = sampleUsers.map(user => user.name);

/* filter() */

const adults = sampleUsers.filter(user => user.age >= 20);

/* find() */

const firstAdult = sampleUsers.find(user => user.age >= 20);

/* reduce() */

const totalAge =
    sampleUsers.reduce((sum, user) => sum + user.age, 0);