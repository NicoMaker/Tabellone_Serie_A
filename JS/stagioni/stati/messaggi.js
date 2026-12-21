// Messaggi di errore e di nessun risultato.
Object.assign(StandingsApp.prototype, {
  showError() {
    const errorMessage = document.getElementById("error-message");
    errorMessage.style.display = "flex";
  },

  hideError() {
    const errorMessage = document.getElementById("error-message");
    errorMessage.style.display = "none";
  },

  showNoResults() {
    const noResultsMessage = document.getElementById("no-results-message");
    noResultsMessage.style.display = "flex";
  },

  hideNoResults() {
    const noResultsMessage = document.getElementById("no-results-message");
    if (noResultsMessage) noResultsMessage.style.display = "none";
  },
});
