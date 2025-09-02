// script.js

// Contact Form Handling
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  alert("Thank you for reaching out! Your message has been sent.");
  this.reset();
});

// Smooth Scroll for Navigation Links
document.querySelectorAll("header ul li a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});