
// =========================================
// INTRO CURTAIN ANIMATION
// =========================================

const intro = document.getElementById("intro");
const enterButton = document.getElementById("enterButton");
const skipIntro = document.getElementById("skipIntro");

function openCurtain() {
  if (!intro || intro.classList.contains("open")) return;

  intro.classList.add("open");

  window.setTimeout(() => {
    intro.classList.add("done");
  }, 1750);
}

if (enterButton) {
  enterButton.addEventListener("click", openCurtain);
}

if (skipIntro) {
  skipIntro.addEventListener("click", openCurtain);
}

window.addEventListener("load", () => {
  window.setTimeout(openCurtain, 4200);
});


// =========================================
// MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("show");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}


// =========================================
// AUTOMATIC COPYRIGHT YEAR
// =========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// =========================================
// CONTACT FORM DEMO
// =========================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    if (formStatus) {
      formStatus.textContent =
        "Thank you! Your enquiry is ready. Connect this form to an email or booking service to receive submissions.";
    }

    contactForm.reset();
  });
}


// =========================================
// 3D FOOD CARD SCROLL REVEAL
// =========================================

const foodCards = document.querySelectorAll(".food-card");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (foodCards.length) {

  // Show cards immediately if reduced motion is preferred
  // or if IntersectionObserver is not supported.

  if (
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
  ) {

    foodCards.forEach(card => {
      card.classList.add("is-visible");
    });

  } else {

    // Initial hidden 3D state

    foodCards.forEach(card => {
      card.classList.add("reveal-ready");
    });

    // Observe cards when scrolling

    const foodObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            // Show card with 3D animation

            entry.target.classList.add("is-visible");

            entry.target.classList.remove("reveal-ready");

            // Animate each card only once

            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    // Start observing all food cards

    foodCards.forEach(card => {
      foodObserver.observe(card);
    });

  }
}
