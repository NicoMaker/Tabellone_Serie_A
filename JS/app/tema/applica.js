// Applica il tema (dark/light) al documento e aggiorna l'icona del pulsante.
function applyTheme(theme) {
  document.documentElement.classList.toggle("light", theme === "light");
  updateThemeIcon(theme);
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById("theme-toggle");
  const icon = themeToggle && themeToggle.querySelector(".theme-icon");
  if (icon) icon.textContent = theme === "light" ? "🌙" : "🌞";
}
