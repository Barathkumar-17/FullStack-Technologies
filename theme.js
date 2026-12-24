const themeButtons = document.querySelectorAll("[data-theme-option]");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("observation-theme", theme);

  themeButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.themeOption === theme)
    );
  });
}

themeButtons.forEach((button) => {
  button.addEventListener("click", () => setTheme(button.dataset.themeOption));
});

setTheme(localStorage.getItem("observation-theme") || "dark");
