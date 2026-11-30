
// POWER FITNESS JAVASCRIPT

// Mobile Navigation
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigation:", link.textContent);
    });
});

// Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    "section, .service-card, .trainer-card"
).forEach(element => {
    observer.observe(element);
});

// Button Click Effect
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", () => {
        console.log("Power Fitness button clicked");
    });
});

console.log("POWER FITNESS WEBSITE LOADED!");


// MEMBERSHIP REGISTRATION

const membershipForm = document.getElementById("membershipForm");

if (membershipForm) {
    membershipForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = membershipForm.elements["name"].value;

        alert(
            "Thank you " + name +
            "! Your registration form is ready."
        );

        membershipForm.reset();
    });
}


