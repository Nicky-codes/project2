// Main JavaScript file for Sweet Moments Photography.

document.addEventListener("DOMContentLoaded", function () {

  // Automatically display the current year.
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Highlight the current page in the navigation.
  const pageName =
    location.pathname.endsWith("detail.html")
      ? "collection"
      : location.pathname.endsWith("contact.html")
      ? "contact"
      : "home";

  const currentLink = document.querySelector(
    '[data-nav="' + pageName + '"]'
  );

    if (currentLink) {
    currentLink.setAttribute("aria-current", "page");
  }


  // MOBILE NAVIGATION MENU
  const menuButton = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");

  if (menuButton && menu) {

    menuButton.addEventListener("click", function () {

      const isOpen = menu.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuButton.textContent = isOpen ? "Close" : "Menu";

    });

  }

   // DARK AND LIGHT MODE
  const themeButton = document.getElementById("theme-toggle");

  function applyTheme(theme) {

    document.body.dataset.theme = theme;

    document.documentElement.setAttribute(
      "data-bs-theme",
      theme
    );

    if (themeButton) {

      themeButton.textContent =
        theme === "dark" ? "Light mode" : "Dark mode";

      themeButton.setAttribute(
        "aria-pressed",
        String(theme === "dark")
      );

    }

  }

  if (themeButton) {

    const savedTheme =
      localStorage.getItem("sweetMomentsTheme") || "light";

    applyTheme(savedTheme);

    themeButton.addEventListener("click", function () {

      const nextTheme =
        document.body.dataset.theme === "dark"
          ? "light"
          : "dark";

      applyTheme(nextTheme);

      localStorage.setItem(
        "sweetMomentsTheme",
        nextTheme
      );

    });

  }

