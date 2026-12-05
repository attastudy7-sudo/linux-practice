(function () {
  var root = document.documentElement;
  var scheme = matchMedia("(prefers-color-scheme: dark)");
  var saved = null;
  try {
    saved = localStorage.getItem("courses.theme");
  } catch (e) {}
  if (saved === "light" || saved === "dark") {
    root.dataset.theme = saved;
    root.dataset.themePreference = "user";
  } else {
    root.dataset.theme = scheme.matches ? "dark" : "light";
    root.dataset.themePreference = "system";
  }

  window.syncCoursesTheme = function () {
    var button = document.getElementById("themeBtn");
    if (button) button.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue("--bg").trim();
  };

  window.toggleCoursesTheme = function () {
    var theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    root.dataset.themePreference = "user";
    try { localStorage.setItem("courses.theme", theme); } catch (e) {}
    window.syncCoursesTheme();
  };

  document.addEventListener("DOMContentLoaded", window.syncCoursesTheme);
  var followSystem = function (event) {
    if (root.dataset.themePreference === "system") {
      root.dataset.theme = event.matches ? "dark" : "light";
      window.syncCoursesTheme();
    }
  };
  if (scheme.addEventListener) scheme.addEventListener("change", followSystem);
  else if (scheme.addListener) scheme.addListener(followSystem);
})();
