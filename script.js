// ============================
// Global JavaScript (all pages)
// ============================

document.addEventListener("DOMContentLoaded", () => {
  // ======================
  // 1. Mobile Menu Toggle
  // ======================
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav ul");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }

  // ======================
  // 2. Review Form (Home)
  // ======================
  const toggleButton = document.getElementById("toggle-review");
  const reviewForm = document.getElementById("review-form");

  if (toggleButton && reviewForm) {
    reviewForm.style.display = "none"; // hide initially

    toggleButton.addEventListener("click", () => {
      if (reviewForm.style.display === "none") {
        reviewForm.style.display = "block";
        toggleButton.textContent = "Close Review Form";
      } else {
        reviewForm.style.display = "none";
        toggleButton.textContent = "Add Your Review";
      }
    });
  }

  // ======================
  // 3. FAQ Ask Question Form
  // ======================
  const askBtn = document.getElementById("ask-question-btn");
  const askForm = document.getElementById("ask-question-form");
  const closeForm = document.getElementById("close-form");

  if (askBtn && askForm && closeForm) {
    askForm.classList.add("hidden"); // hide initially

    askBtn.addEventListener("click", () => {
      askForm.classList.remove("hidden");
    });

    closeForm.addEventListener("click", () => {
      askForm.classList.add("hidden");
    });
  }

  // ======================
  // 4. Booking Page (Optional)
  // ======================
  const bookingForm = document.querySelector("#booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you! Your booking request has been submitted.");
      bookingForm.reset();
    });
  }

  // ======================
  // 5. Contact Form (Optional)
  // ======================
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for contacting us! We’ll get back to you soon.");
      contactForm.reset();
    });
  }
});

// ======================
// 4. Booking Page Validation
// ======================
const bookingForm = document.querySelector("#bookingForm");
if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value;
    const service = document.getElementById("service").value;

    // Get error span elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const dateError = document.getElementById("dateError");
    const serviceError = document.getElementById("serviceError");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    dateError.textContent = "";
    serviceError.textContent = "";

    let isValid = true;
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    // Name validation
    if (!name) {
      nameError.textContent = "Please enter your full name.";
      isValid = false;
    }

    // Email validation
    if (!email) {
      emailError.textContent = "Please enter your email.";
      isValid = false;
    } else if (!emailPattern.test(email)) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    // Date validation
    if (!date) {
      dateError.textContent = "Please select a date.";
      isValid = false;
    }

    // Service validation
    if (!service) {
      serviceError.textContent = "Please select a service.";
      isValid = false;
    }

    // If all fields are valid
    if (isValid) {
      alert("Thank you! Your appointment has been booked.");
      bookingForm.reset();
    }
  });
}

// ============================
// Global JavaScript (all pages)
// ============================

document.addEventListener("DOMContentLoaded", () => {
  // ======================
  // 1. Mobile Menu Toggle
  // ======================
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav ul");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }

  // ======================
  // 2. Review Form (Home)
  // ======================
  const toggleButton = document.getElementById("toggle-review");
  const reviewForm = document.getElementById("review-form");

  if (toggleButton && reviewForm) {
    reviewForm.style.display = "none"; // hide initially

    toggleButton.addEventListener("click", () => {
      if (reviewForm.style.display === "none") {
        reviewForm.style.display = "block";
        toggleButton.textContent = "Close Review Form";
      } else {
        reviewForm.style.display = "none";
        toggleButton.textContent = "Add Your Review";
      }
    });
  }

  // ======================
  // 3. FAQ Ask Question Form
  // ======================
  const askBtn = document.getElementById("ask-question-btn");
  const askForm = document.getElementById("ask-question-form");
  const closeForm = document.getElementById("close-form");

  if (askBtn && askForm && closeForm) {
    askForm.classList.add("hidden"); // hide initially

    askBtn.addEventListener("click", () => {
      askForm.classList.remove("hidden");
    });

    closeForm.addEventListener("click", () => {
      askForm.classList.add("hidden");
    });

    // Ask a Question form validation
    const questionForm = askForm.querySelector("form");
    questionForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const question = document.getElementById("question").value.trim();
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

      if (!name) {
        alert("Please enter your name.");
        return;
      }
      if (!email || !emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }
      if (!question) {
        alert("Please type your question.");
        return;
      }

      alert("Thank you! Your question has been submitted.");
      questionForm.reset();
      askForm.classList.add("hidden");
    });
  }

  // ======================
  // 4. Booking Form Validation
  // ======================
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const date = document.getElementById("date").value;
      const service = document.getElementById("service").value;

      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const dateError = document.getElementById("dateError");
      const serviceError = document.getElementById("serviceError");

      // Clear previous errors
      nameError.textContent = "";
      emailError.textContent = "";
      dateError.textContent = "";
      serviceError.textContent = "";

      let isValid = true;
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

      if (!name) {
        nameError.textContent = "Please enter your full name.";
        isValid = false;
      }
      if (!email) {
        emailError.textContent = "Please enter your email.";
        isValid = false;
      } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }
      if (!date) {
        dateError.textContent = "Please select a date.";
        isValid = false;
      }
      if (!service) {
        serviceError.textContent = "Please select a service.";
        isValid = false;
      }

      if (isValid) {
        alert("Thank you! Your appointment has been booked.");
        bookingForm.reset();
      }
    });
  }

  // ======================
  // 5. Contact Form Validation
  // ======================
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const message = document.getElementById("contactMessage").value.trim();
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

      if (!name) {
        alert("Please enter your name.");
        return;
      }
      if (!email || !emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }
      if (!message) {
        alert("Please type your message.");
        return;
      }

      alert("Thank you! Your message has been sent.");
      contactForm.reset();
    });
  }
});





