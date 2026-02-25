document.addEventListener("DOMContentLoaded", () => {
  const copyButtons = document.querySelectorAll("[data-copy-target]");
  const statusToggle = document.querySelector("[data-status-toggle]");
  const statusBadge = document.querySelector(".status-badge");
  const checklistControls = document.querySelectorAll("[data-checklist-item]");
  const navToggle = document.querySelector(".primary-nav__toggle");
  const navMenu = document.querySelector("#primary-nav-menu");
  const navLinks = document.querySelectorAll("[data-route-link]");
  const contextTitle = document.querySelector(".context-header__title");
  const contextSubtitle = document.querySelector(".context-header__subtitle");
  const routeTitle = document.querySelector("[data-route-title]");
  const routeSubtitle = document.querySelector("[data-route-subtitle]");

  copyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetSelector = button.getAttribute("data-copy-target");
      const target = targetSelector
        ? document.querySelector(targetSelector)
        : null;

      if (!target) {
        return;
      }

      const text = target.innerText.trim();

      navigator.clipboard
        .writeText(text)
        .then(() => {
          const originalText = button.textContent;
          button.textContent = "Copied";
          button.disabled = true;

          window.setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
          }, 1500);
        })
        .catch(() => {
          // If clipboard access fails, keep the interface quiet.
        });
    });
  });

  if (statusToggle && statusBadge) {
    statusToggle.addEventListener("click", () => {
      const isIdle = statusBadge.classList.contains("status-badge--idle");
      const isActive = statusBadge.classList.contains("status-badge--active");

      if (isIdle) {
        statusBadge.classList.remove("status-badge--idle");
        statusBadge.classList.add("status-badge--active");
        statusBadge.textContent = "In Progress";
        statusToggle.textContent = "Mark as shipped";
      } else if (isActive) {
        statusBadge.classList.remove("status-badge--active");
        statusBadge.classList.add("status-badge--shipped");
        statusBadge.textContent = "Shipped";
        statusToggle.textContent = "Reset status";
      } else {
        statusBadge.classList.remove("status-badge--shipped");
        statusBadge.classList.add("status-badge--idle");
        statusBadge.textContent = "Not Started";
        statusToggle.textContent = "Mark as in progress";
      }
    });
  }

  checklistControls.forEach((control) => {
    control.addEventListener("click", () => {
      const currentlyChecked = control.getAttribute("data-checked") === "true";
      const newValue = !currentlyChecked;
      control.setAttribute("data-checked", String(newValue));

      const box = control.querySelector(".checklist__box");
      if (box) {
        box.textContent = newValue ? "▣" : "□";
      }
    });
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.getAttribute("data-open") === "true";
      navMenu.setAttribute("data-open", String(!isOpen));
      navToggle.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  const routes = {
    "/": {
      title: "Dashboard",
      subtitle: "This section will be built in the next step.",
      navKey: "/dashboard",
    },
    "/dashboard": {
      title: "Dashboard",
      subtitle: "This section will be built in the next step.",
      navKey: "/dashboard",
    },
    "/saved": {
      title: "Saved",
      subtitle: "This section will be built in the next step.",
      navKey: "/saved",
    },
    "/digest": {
      title: "Digest",
      subtitle: "This section will be built in the next step.",
      navKey: "/digest",
    },
    "/settings": {
      title: "Settings",
      subtitle: "This section will be built in the next step.",
      navKey: "/settings",
    },
    "/proof": {
      title: "Proof",
      subtitle: "This section will be built in the next step.",
      navKey: "/proof",
    },
  };

  function setActiveLink(navKey) {
    navLinks.forEach((link) => {
      const linkKey = link.getAttribute("data-route-link");
      const isActive = linkKey === navKey;
      link.classList.toggle("primary-nav__link--active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function renderRoute(path) {
    const route = routes[path] || null;

    if (!route) {
      const notFoundTitle = "Page Not Found";
      const notFoundSubtitle =
        "The page you are looking for does not exist.";

      if (contextTitle) contextTitle.textContent = notFoundTitle;
      if (contextSubtitle) contextSubtitle.textContent = notFoundSubtitle;
      if (routeTitle) routeTitle.textContent = notFoundTitle;
      if (routeSubtitle) routeSubtitle.textContent = notFoundSubtitle;

      setActiveLink(null);
      return;
    }

    if (contextTitle) contextTitle.textContent = route.title;
    if (contextSubtitle) contextSubtitle.textContent = route.subtitle;
    if (routeTitle) routeTitle.textContent = route.title;
    if (routeSubtitle) routeSubtitle.textContent = route.subtitle;

    setActiveLink(route.navKey);
  }

  function getPathFromHash() {
    const raw = window.location.hash || "";
    const value = raw.startsWith("#") ? raw.slice(1) : raw;
    if (value === "" || value === "/") {
      return "/dashboard";
    }
    return value;
  }

  function handleHashChange() {
    const path = getPathFromHash();
    renderRoute(path);

    if (navMenu && navMenu.getAttribute("data-open") === "true") {
      navMenu.setAttribute("data-open", "false");
      if (navToggle) {
        navToggle.setAttribute("aria-expanded", "false");
      }
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const target = link.getAttribute("data-route-link");
      if (!target) return;
      window.location.hash = target;
    });
  });

  window.addEventListener("hashchange", handleHashChange);
  handleHashChange();
});

