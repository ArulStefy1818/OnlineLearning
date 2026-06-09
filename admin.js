// DISPLAY USER EMAIL

const userEmail = document.getElementById("userEmail");

const savedEmail = localStorage.getItem("userEmail");

if(savedEmail){
    userEmail.textContent = savedEmail;
}else{
    userEmail.textContent = "admin@gmail.com";
}


// ACTIVE MENU

const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(link => {

    link.addEventListener("click", function(){

        menuLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// LOGOUT

const logoutBtn = document.querySelector(".logout");

if(logoutBtn){

    logoutBtn.addEventListener("click", function(){

        localStorage.removeItem("userEmail");

    });

}


// CARD ANIMATION ON LOAD

const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {

        card.style.transition = "0.5s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";

    }, index * 150);

});

// ==========================
// COURSE VIEW BUTTON
// ==========================

const viewButtons = document.querySelectorAll(".view-btn");

viewButtons.forEach(button => {

    button.addEventListener("click", function () {

        const courseCard = this.closest(".course-card");

        const courseName =
            courseCard.querySelector("h4").textContent;

        const students =
            courseCard.querySelector("p").textContent;

        alert(
            "Course Details\n\n" +
            "Course: " + courseName + "\n" +
            students
        );

    });

});


// ==========================
// COURSE EDIT BUTTON
// ==========================

const editButtons = document.querySelectorAll(".edit-btn");

editButtons.forEach(button => {

    button.addEventListener("click", function () {

        const courseCard = this.closest(".course-card");

        const courseTitle =
            courseCard.querySelector("h4");

        const currentName = courseTitle.textContent;

        const newName = prompt(
            "Edit Course Name:",
            currentName
        );

        if (newName && newName.trim() !== "") {

            courseTitle.textContent = newName;

            showToast("Course Updated Successfully");

        }

    });

});


// ==========================
// TOAST NOTIFICATION
// ==========================

function showToast(message) {

    const toast = document.createElement("div");

    toast.classList.add("toast");

    toast.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        ${message}
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 300);

    }, 3000);

}

// ================================
// SETTINGS PAGE VALIDATION
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const profileForm = document.querySelectorAll(".settings-form")[0];
    const passwordForm = document.querySelectorAll(".settings-form")[1];

    // ==========================
    // PROFILE FORM VALIDATION
    // ==========================

    profileForm.addEventListener("submit", function(e){

        e.preventDefault();

        const fullName = profileForm.querySelector('input[type="text"]').value.trim();
        const email = profileForm.querySelector('input[type="email"]').value.trim();
        const phone = profileForm.querySelectorAll('input[type="text"]')[1].value.trim();

        const namePattern = /^[A-Za-z\s]+$/;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^[0-9]{10}$/;

        // Empty Fields
        if(fullName === "" || email === "" || phone === ""){
            alert("All profile fields are required.");
            return;
        }

        // Name Validation
        if(!namePattern.test(fullName)){
            alert("Name should contain only alphabets.");
            return;
        }

        // Email Validation
        if(!emailPattern.test(email)){
            alert("Please enter a valid email address.");
            return;
        }

        // Phone Validation
        if(!phonePattern.test(phone)){
            alert("Phone number must contain exactly 10 digits.");
            return;
        }

        alert("Profile updated successfully!");

        profileForm.reset();

    });

    // ==========================
    // PASSWORD VALIDATION
    // ==========================

    passwordForm.addEventListener("submit", function(e){

        e.preventDefault();

        const currentPassword =
        passwordForm.querySelectorAll('input[type="password"]')[0].value.trim();

        const newPassword =
        passwordForm.querySelectorAll('input[type="password"]')[1].value.trim();

        const confirmPassword =
        passwordForm.querySelectorAll('input[type="password"]')[2].value.trim();

        // Empty Fields
        if(
            currentPassword === "" ||
            newPassword === "" ||
            confirmPassword === ""
        ){
            alert("All password fields are required.");
            return;
        }

        // Password Length
        if(newPassword.length < 6){
            alert("New password must be at least 6 characters long.");
            return;
        }

        // Confirm Password
        if(newPassword !== confirmPassword){
            alert("Passwords do not match.");
            return;
        }

        alert("Password updated successfully!");

        passwordForm.reset();

    });

});