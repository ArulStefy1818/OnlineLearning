// FORM SWITCH

const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

document.getElementById("showRegister").addEventListener("click", function(e){
    e.preventDefault();

    loginForm.classList.remove("active");
    registerForm.classList.add("active");

    loginBtn.classList.remove("active");
    registerBtn.classList.add("active");
});

document.getElementById("showLogin").addEventListener("click", function(e){
    e.preventDefault();

    registerForm.classList.remove("active");
    loginForm.classList.add("active");

    registerBtn.classList.remove("active");
    loginBtn.classList.add("active");
});

loginBtn.addEventListener("click", function(){
    registerForm.classList.remove("active");
    loginForm.classList.add("active");

    registerBtn.classList.remove("active");
    loginBtn.classList.add("active");
});

registerBtn.addEventListener("click", function(){
    loginForm.classList.remove("active");
    registerForm.classList.add("active");

    loginBtn.classList.remove("active");
    registerBtn.classList.add("active");
});


// PASSWORD SHOW / HIDE

document.querySelectorAll(".toggle-password").forEach(icon => {

    icon.addEventListener("click", () => {

        const input = icon.previousElementSibling;

        if(input.type === "password"){
            input.type = "text";
            icon.classList.replace("fa-eye","fa-eye-slash");
        }else{
            input.type = "password";
            icon.classList.replace("fa-eye-slash","fa-eye");
        }

    });

});


// SIGNUP FORM

document.getElementById("register-form").addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    // EMPTY CHECK
    if(name === "" || email === "" || phone === "" || password === "" || confirmPassword === ""){
        alert("Please fill all fields.");
        return;
    }

    // NAME - ALPHABET ONLY
    const namePattern = /^[A-Za-z ]+$/;
    if(!namePattern.test(name)){
        alert("Name should contain only alphabets.");
        return;
    }

    // EMAIL VALIDATION
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
    if(!emailPattern.test(email)){
        alert("Enter a valid email address.");
        return;
    }

    // PHONE - EXACT 10 DIGITS
    const phonePattern = /^[0-9]{10}$/;
    if(!phonePattern.test(phone)){
        alert("Phone number must be exactly 10 digits.");
        return;
    }

    // PASSWORD MIN 6 CHAR
    if(password.length < 6){
        alert("Password must be at least 6 characters.");
        return;
    }

    // CONFIRM PASSWORD
    if(password !== confirmPassword){
        alert("Passwords do not match.");
        return;
    }

    alert("Account Created Successfully!");

    this.reset();

    document.getElementById("loginForm").classList.add("active");
    document.getElementById("registerForm").classList.remove("active");

    document.getElementById("loginBtn").classList.add("active");
    document.getElementById("registerBtn").classList.remove("active");


});

// LOGIN FORM

// LOGIN FORM
document.getElementById("login-form").addEventListener("submit", function(e){

    e.preventDefault();

    const role = document.getElementById("loginRole").value;
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if(role === "" || email === "" || password === ""){
        alert("Please fill all fields.");
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

    if(!emailPattern.test(email)){
        alert("Enter a valid email address.");
        return;
    }

    if(password.length < 6){
        alert("Password must be at least 6 characters.");
        return;
    }

    // ✅ STORE EMAIL IN LOCALSTORAGE
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userRole", role);

    // ROLE BASED REDIRECT
    if(role === "student"){
        window.location.href = "student-dashboard.html";
    }

    if(role === "admin"){
        window.location.href = "admin.html";
    }

});