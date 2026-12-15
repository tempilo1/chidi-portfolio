// MOBILE NAVIGATION MENU
const menuButton = document.getElementById("menu-btn");
const menuIcon = document.getElementById("menu-icon");
const mobileMenu = document.getElementById("mobile-menu");

if (menuButton && mobileMenu && menuIcon) {
  menuButton.addEventListener("click", () => {
    const isOpening = !mobileMenu.classList.contains("is-open");

    mobileMenu.classList.toggle("is-open", isOpening);
    mobileMenu.setAttribute("aria-hidden", String(!isOpening));
    menuButton.setAttribute("aria-expanded", String(isOpening));
    menuButton.setAttribute(
      "aria-label",
      isOpening ? "Close navigation menu" : "Open navigation menu"
    );

    menuIcon.textContent = isOpening ? "✕" : "☰";
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("is-open");
      mobileMenu.setAttribute("aria-hidden", "true");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");

      menuIcon.textContent = "☰";
    });
  });
}

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ABOUT SECTION - READ MORE / READ LESS
const aboutToggle = document.getElementById("about-toggle");
const aboutMore = document.getElementById("about-more");
const aboutToggleText = document.getElementById("about-toggle-text");
const aboutToggleIcon = document.getElementById("about-toggle-icon");

if (aboutToggle && aboutMore) {
  aboutToggle.addEventListener("click", () => {
    const isExpanded = aboutToggle.getAttribute("aria-expanded") === "true";

    aboutMore.hidden = isExpanded;

    aboutToggle.setAttribute("aria-expanded", String(!isExpanded));
    aboutToggleText.textContent = isExpanded ? "Read more" : "Read less";
    aboutToggleIcon.textContent = isExpanded ? "↓" : "↑";
  });
}
// SCROLL REVEAL ANIMATION
document.documentElement.classList.add("js");

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });
}
// BACK TO TOP BUTTON
const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {
    window.addEventListener("scroll", () => {
        backToTopButton.classList.toggle(
            "is-visible",
            window.scrollY > 400
        );
    });

    backToTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}