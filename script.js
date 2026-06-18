/* =========================
   1. Scroll Progress Bar
========================= */

window.addEventListener("scroll", () => {

    let scrollTop = window.scrollY;

    let documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress =
        (scrollTop / documentHeight) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";
});


/* =========================
   2. Dynamic Navbar
========================= */

window.addEventListener("scroll", () => {

    const navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {

        navbar.style.background = "#000";
        navbar.style.boxShadow =
            "0 2px 10px rgba(0,0,0,0.3)";

    } else {

        navbar.style.background = "#0f172a";
        navbar.style.boxShadow = "none";

    }

});


/* =========================
   3. Time-Based Greeting
========================= */

const greeting = document.getElementById("greeting");

const hour = new Date().getHours();

if (hour < 12) {

    greeting.innerText =
        "☀️ Good Morning! Welcome to My Portfolio";

}
else if (hour < 18) {

    greeting.innerText =
        "🌤️ Good Afternoon! Welcome to My Portfolio";

}
else {

    greeting.innerText =
        "🌙 Good Evening! Welcome to My Portfolio";

}


/* =========================
   4. Live Character Counter
========================= */

const message = document.getElementById("message");
const counter = document.getElementById("counter");

message.addEventListener("input", () => {

    counter.innerText =
        `Characters: ${message.value.length} / 250`;

});


/* =========================
   5. Contact Form Validation
========================= */

document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
        document.getElementById("name").value.trim();

    let email =
        document.getElementById("email").value.trim();

    let userMessage =
        document.getElementById("message").value.trim();

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("messageError").innerText = "";

    let valid = true;


    /* Name Validation */

    if(name === ""){

        document.getElementById("nameError").innerText =
            "Please enter your name.";

        valid = false;
    }


    /* Email Validation */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === ""){

        document.getElementById("emailError").innerText =
            "Please enter your email.";

        valid = false;

    }
    else if(!emailPattern.test(email)){

        document.getElementById("emailError").innerText =
            "Please enter a valid email.";

        valid = false;
    }


    /* Message Validation */

    if(userMessage === ""){

        document.getElementById("messageError").innerText =
            "Please enter your message.";

        valid = false;
    }

    if(userMessage.length > 250){

        document.getElementById("messageError").innerText =
            "Message cannot exceed 250 characters.";

        valid = false;
    }


    /* Success */

    if(valid){

        alert(
            "✅ Thank you! Your message has been submitted successfully."
        );

        document.getElementById("contactForm").reset();

        counter.innerText = "Characters: 0 / 250";
    }

});


/* =========================
   6. Manual Dark Mode Toggle
========================= */

const themeToggle =
    document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeToggle.innerText =
            "☀️ Light Mode";

    } else {

        themeToggle.innerText =
            "🌙 Dark Mode";
    }

});