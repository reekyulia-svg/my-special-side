const THEME_KEY = "rieiek-yuliia-theme";

const slides = [
  {
    src: "images/kramatorsk-night-fountains.jpg",
    alt: "Нічні фонтани у Краматорську",
    title: "Нічні фонтани",
    credit: "Фото з Wikimedia Commons"
  },
  {
    src: "images/kramatorsk-city.jpg",
    alt: "Міський краєвид Краматорська",
    title: "Краматорськ у деталях",
    credit: "Фото з Wikimedia Commons"
  },
  {
    src: "images/kramatorsk-dry-fountain.jpg",
    alt: "Сухий фонтан у Краматорську",
    title: "Сухий фонтан",
    credit: "Фото з Wikimedia Commons"
  },
  {
    src: "images/kramatorsk-park-church.jpg",
    alt: "Церква в парку Краматорська",
    title: "Парк і тиша",
    credit: "Фото з Wikimedia Commons"
  }
];

function getInitialTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }

  return "light";
}

function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);

  document.querySelectorAll("[data-theme-choice]").forEach((button) => {
    const isActive = button.dataset.themeChoice === theme;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function initThemeSwitcher() {
  applyTheme(getInitialTheme());

  document.querySelectorAll("[data-theme-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      applyTheme(button.dataset.themeChoice);
    });
  });
}

function initSlideshow() {
  const slideshow = document.querySelector("[data-slideshow]");
  if (!slideshow) {
    return;
  }

  const image = slideshow.querySelector(".slide-image");
  const title = slideshow.querySelector(".slide-title");
  const credit = slideshow.querySelector(".slide-credit");
  const previousButton = slideshow.querySelector("[data-slide-prev]");
  const nextButton = slideshow.querySelector("[data-slide-next]");
  const dotsContainer = slideshow.querySelector("[data-slide-dots]");
  let currentIndex = 0;

  const dotButtons = slides.map((slide, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "slide-dot";
    button.setAttribute("aria-label", `Показати слайд ${index + 1}: ${slide.title}`);
    button.addEventListener("click", () => showSlide(index));
    dotsContainer.appendChild(button);
    return button;
  });

  function updateDots() {
    dotButtons.forEach((button, index) => {
      button.classList.toggle("is-active", index === currentIndex);
      button.setAttribute("aria-current", index === currentIndex ? "true" : "false");
    });
  }

  function showSlide(nextIndex) {
    currentIndex = (nextIndex + slides.length) % slides.length;
    const nextSlide = slides[currentIndex];

    image.classList.add("is-changing");
    window.setTimeout(() => {
      image.src = nextSlide.src;
      image.alt = nextSlide.alt;
      title.textContent = nextSlide.title;
      credit.textContent = nextSlide.credit;
      updateDots();
      image.classList.remove("is-changing");
    }, 140);
  }

  previousButton.addEventListener("click", () => showSlide(currentIndex - 1));
  nextButton.addEventListener("click", () => showSlide(currentIndex + 1));
  showSlide(0);
}

function initScrollTopLinks() {
  document.querySelectorAll("[data-scroll-top]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", window.location.pathname);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeSwitcher();
  initSlideshow();
  initScrollTopLinks();
});
