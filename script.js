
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

