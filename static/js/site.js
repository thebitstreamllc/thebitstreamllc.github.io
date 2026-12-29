(function () {
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    if (toggle) {
      toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  applyTheme(currentTheme());

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  function markContactNav() {
    var contactLink = document.querySelector('.site-nav a[href$="#contact"]');
    var aboutLink = document.querySelector('.site-nav a[href$="/about/"], .site-nav a[href$="/about"]');
    if (!contactLink) {
      return;
    }
    if (window.location.hash === "#contact") {
      contactLink.setAttribute("aria-current", "page");
      if (aboutLink) {
        aboutLink.removeAttribute("aria-current");
      }
    }
  }

  markContactNav();
  window.addEventListener("hashchange", markContactNav);
})();
