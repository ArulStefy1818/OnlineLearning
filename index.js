const header=
document.querySelector("header");


window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.classList.add("scroll");

}

else{

header.classList.remove("scroll");

}

});

const hamburger =
document.querySelector(".hamburger");

const mobileMenu =
document.querySelector(".mobile-menu");

const closeBtn =
document.querySelector(".close");

hamburger.onclick=()=>{

mobileMenu.classList.add("show");

}

closeBtn.onclick=()=>{

mobileMenu.classList.remove("show");

}



const videos=
document.querySelectorAll(".bg-video");

let current=0;

setInterval(()=>{

videos[current].classList.remove("active");

current++;

if(current>=videos.length){

current=0;

}

videos[current].classList.add("active");

},7000);



AOS.init({

duration:1000,

once:true

});

AOS.init({
    duration: 1200,
    once: true,
    offset: 120,
    easing: "ease-in-out"
});

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".contact-form form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = form.querySelector('input[type="text"]').value.trim();
        const email = form.querySelector('input[type="email"]').value.trim();
        const subject = form.querySelectorAll('input[type="text"]')[1].value.trim();
        const message = form.querySelector("textarea").value.trim();

        // Name → alphabets only
        const namePattern = /^[A-Za-z\s]+$/;

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Subject → ONLY characters (alphabets + spaces)
        const subjectPattern = /^[A-Za-z\s]+$/;

        if (name === "" || !namePattern.test(name)) {
            alert("Please enter a valid name (alphabets only)");
            return;
        }

        if (email === "" || !emailPattern.test(email)) {
            alert("Please enter a valid email address");
            return;
        }

        if (subject === "" || !subjectPattern.test(subject)) {
            alert("Subject must contain only letters (no numbers or symbols)");
            return;
        }

        if (message === "") {
            alert("Please enter your message");
            return;
        }

        // SUCCESS
        alert("Form submitted successfully!");
        window.location.href = "404.html";
    });

});

function initMap() {
    
    // Your location (Chennai example)
    const location = { lat: 13.0827, lng: 80.2707 };

    // Create map
    const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 12,
        center: location,
    });

    // Add marker
    const marker = new google.maps.Marker({
        position: location,
        map: map,
        title: "Stackly Learning Platform"
    });
}

// ================= PRELOADER =================
window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        preloader.style.transition = "0.6s ease";
    }, 2000); // loading time
});