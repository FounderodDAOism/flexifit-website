document.getElementById("lead-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(this);

  fetch("https://script.google.com/macros/s/AKfycbxwFP_S6Ut-B4mKIz8KK5v0xxhZc5l73wYN5a7oFiboMxJ1_puJcnFbZvi5aDzSYSVuKA/exec", {
    method: "POST",
    body: formData
  })
    .then(() => {
      alert("Thank you! We will contact you shortly.");
      this.reset();
    })
    .catch(() => {
      alert("Something went wrong. Please try again.");
    });
});
