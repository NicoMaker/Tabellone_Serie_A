// Overlay di caricamento.
Object.assign(StandingsApp.prototype, {
  showLoading(show) {
    const loadingOverlay = document.getElementById("loading-overlay");
    if (show) loadingOverlay.style.display = "flex";
    else loadingOverlay.style.display = "none";
  },
});
