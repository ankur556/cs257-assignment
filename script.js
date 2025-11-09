// --- Responsive Hamburger Menu ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    // Toggle active class on hamburger and nav menu
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close menu when a link is clicked
document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));


// --- Active Nav Link Highlighting on Scroll ---
const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav-link");

const observerOptions = {
    root: null, // observes in relation to the viewport
    rootMargin: '0px',
    threshold: 0.5 // trigger when 50% of the section is visible
};

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Get the ID of the visible section
            const visibleSectionId = entry.target.id;
            
            // Remove active class from all nav links
            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            // Add active class to the corresponding nav link
            // We use querySelector `[href="#..."]` to find the link
            const correspondingNavLink = document.querySelector(`.nav-link[href="#${visibleSectionId}"]`);
            if (correspondingNavLink) {
                correspondingNavLink.classList.add("active");
            }
        }
    });
}, observerOptions);

// Observe each section
sections.forEach(section => {
    sectionObserver.observe(section);
});