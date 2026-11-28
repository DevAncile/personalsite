(function () {
  var storageKey = "personalsite-theme";
  var savedTheme = localStorage.getItem(storageKey);
  var initialTheme = savedTheme === "dark" ? "dark" : "light";

  document.documentElement.dataset.theme = initialTheme;

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector(".theme-toggle");

    if (!toggle) {
      return;
    }

    function updateToggle(theme) {
      var isDark = theme === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
    }

    updateToggle(initialTheme);

    toggle.addEventListener("click", function () {
      var nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = nextTheme;
      localStorage.setItem(storageKey, nextTheme);
      updateToggle(nextTheme);
    });
  });
})();
