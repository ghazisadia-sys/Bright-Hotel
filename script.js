// Bright Hotel – mobilmeny, formulär och bildspel
document.addEventListener("DOMContentLoaded", () => {
  // Aktuellt år i sidfoten
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Mobilmeny
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Öppna meny");
      });
    });
  }

  // Bokningsformulär – visar en lokal demonstrationsbekräftelse.
  const bookingForm = document.querySelector("#booking-form");
  if (bookingForm) {
    const checkin = bookingForm.querySelector("#checkin");
    const checkout = bookingForm.querySelector("#checkout");
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString().slice(0, 10);
    checkin.min = localToday;
    checkout.min = localToday;

    checkin.addEventListener("change", () => {
      checkout.min = checkin.value || localToday;
      if (checkout.value && checkout.value <= checkin.value) {
        checkout.value = "";
      }
    });

    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = document.querySelector("#booking-status");
      if (!bookingForm.reportValidity()) return;
      if (!checkin.value || !checkout.value || checkout.value <= checkin.value) {
        status.textContent = "Välj ett utcheckningsdatum som är efter incheckningsdatumet.";
        checkout.focus();
        return;
      }
      status.textContent = "Tack! Din demonstrationsförfrågan är ifylld. Ingen riktig bokning har skickats.";
      bookingForm.reset();
      checkout.min = localToday;
    });
  }

  // Kontaktformulär – ingen information skickas till en server.
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      document.querySelector("#contact-status").textContent =
        "Tack för ditt meddelande! Detta är en demo, så meddelandet har inte skickats.";
      contactForm.reset();
    });
  }

  // Bildspel på sidan Sevärdheter
  const slides = Array.from(document.querySelectorAll(".slide"));
  if (slides.length) {
    let currentSlide = 0;
    const count = document.querySelector("#slide-count");

    const showSlide = (index) => {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === currentSlide);
      });
      if (count) {
        count.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      }
    };

    document.querySelectorAll("[data-slide]").forEach((button) => {
      button.addEventListener("click", () => {
        showSlide(currentSlide + (button.dataset.slide === "next" ? 1 : -1));
      });
    });
    showSlide(0);
  }
});
