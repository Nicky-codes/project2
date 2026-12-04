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

   // HOMEPAGE SEARCH, FILTERS AND SAVED COLLECTIONS
  const grid = document.getElementById("project-grid");

  if (grid && typeof projects !== "undefined") {

    const search = document.getElementById("search-input");
    const count = document.getElementById("result-count");
    const noResults = document.getElementById("no-results");
    const savedCount = document.getElementById("saved-count");

    let activeFilter = "all";

    let savedIds = JSON.parse(
      localStorage.getItem("sweetMomentsSaved") || "[]"
    );


    // Update the number of saved collections.
    function updateSavedCount() {

      if (savedCount) {
        savedCount.textContent = savedIds.length;
      }

    }

       // Create the portfolio cards from data.js.
    function renderProjects() {

      const term = search.value.trim().toLowerCase();

      const visible = projects.filter(function (project) {

        const matchesFilter =
          activeFilter === "all" ||
          project.category === activeFilter;

        const matchesText =
          (
            project.title +
            " " +
            project.description +
            " " +
            project.category
          ).toLowerCase().includes(term);

        return matchesFilter && matchesText;

      });

      grid.innerHTML = "";


      visible.forEach(function (project) {

        const card = document.createElement("article");
        card.className = "project-card";

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.title;

        const body = document.createElement("div");
        body.className = "project-card-body";

        const heading = document.createElement("h3");
        heading.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const link = document.createElement("a");
        link.className = "display-button";
        link.href = "detail.html";
        link.textContent = "View Collection";

        const save = document.createElement("button");
        save.className = "save-button";
        save.type = "button";

        save.textContent =
          savedIds.includes(project.id)
            ? "Saved ✓"
            : "Save collection";

        save.setAttribute(
          "aria-pressed",
          String(savedIds.includes(project.id))
        );

        
        // Save or remove a collection.
        save.addEventListener("click", function () {

          if (savedIds.includes(project.id)) {

            savedIds = savedIds.filter(function (id) {
              return id !== project.id;
            });

          } else {

            savedIds.push(project.id);

          }

          localStorage.setItem(
            "sweetMomentsSaved",
            JSON.stringify(savedIds)
          );

          renderProjects();
          updateSavedCount();

        });


        body.append(
          heading,
          description,
          link,
          save
        );

        card.append(image, body);

        grid.append(card);

      });

      // Update result count and no-results message.
      count.textContent =
        "Showing " + visible.length +
        " of " + projects.length + " collections";

      noResults.hidden = visible.length !== 0;

      updateSavedCount();

    }


    // Search collections while typing.
    search.addEventListener("input", renderProjects);

        // Filter collections by category.
    document.querySelectorAll("[data-filter]").forEach(
      function (button) {

        button.addEventListener("click", function () {

          activeFilter = button.dataset.filter;

          document.querySelectorAll("[data-filter]").forEach(
            function (item) {

              const active = item === button;

              item.classList.toggle("active", active);

              item.setAttribute(
                "aria-pressed",
                String(active)
              );

            }
          );

          renderProjects();

        });

      }
    );

    renderProjects();

  }

    // DETAIL PAGE READ-MORE BUTTON
  const readMoreButton = document.getElementById("read-more");
  const moreCopy = document.getElementById("more-copy");

  if (readMoreButton && moreCopy) {

    readMoreButton.addEventListener("click", function () {

      const expanded =
        readMoreButton.getAttribute("aria-expanded") === "true";

      moreCopy.hidden = expanded;

      readMoreButton.setAttribute(
        "aria-expanded",
        String(!expanded)
      );

      readMoreButton.textContent =
        expanded ? "Read more" : "Read less";

    });

  }

   // CONTACT PAGE CHARACTER COUNTER
  const message = document.getElementById("message");
  const characterCount = document.getElementById("character-count");

  if (message && characterCount) {

    message.addEventListener("input", function () {

      characterCount.textContent = message.value.length;

    });

  }


  // CONTACT FORM VALIDATION
  const form = document.getElementById("contact-form");

  if (form) {

    form.addEventListener("submit", function (event) {

      event.preventDefault();

      const fields = [
        "first-name",
        "last-name",
        "email",
        "topic",
        "message"
      ];

      let valid = true;


      // Check each required field.
      fields.forEach(function (id) {

        const field = document.getElementById(id);
        const error = document.getElementById(id + "-error");

        let messageText = "";

        if (!field.value.trim()) {

          messageText = "This field is required.";

        } else if (
          id === "email" &&
          !field.checkValidity()
        ) {

          messageText = "Enter a valid email address.";

        }

        field.setAttribute(
          "aria-invalid",
          String(Boolean(messageText))
        );

        error.textContent = messageText;

        if (messageText) {
          valid = false;
        }

      });


      // Check the consent checkbox.
      const consent = document.getElementById("consent");
      const consentError = document.getElementById("consent-error");

      consentError.textContent =
        consent.checked ? "" : "Please check the consent box.";

      if (!consent.checked) {
        valid = false;
      }


      // Display the form result.
      const status = document.getElementById("form-status");

      if (valid) {

        status.textContent =
          "Thank you! Your form has been checked. " +
          "This class project does not send messages to a server.";

        form.reset();

        characterCount.textContent = "0";

      } else {

        status.textContent =
          "Please review the highlighted fields and try again.";

        const firstInvalid =
          form.querySelector('[aria-invalid="true"]') ||
          (!consent.checked ? consent : null);

        if (firstInvalid) {
          firstInvalid.focus();
        }

      }

    });

  }

});

        



