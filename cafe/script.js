// Scroll animations
const elements = document.querySelectorAll("[data-animate]");
window.addEventListener("scroll", () => {
  elements.forEach(el => {
    const rect = el.getBoundingClientRect().top;
    if (rect < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});

// Order form
const form = document.querySelector(".order-form");
form.addEventListener("submit", e => {
  e.preventDefault();
  alert("✅ Thank you! Your order has been received.");
  form.reset();
});
