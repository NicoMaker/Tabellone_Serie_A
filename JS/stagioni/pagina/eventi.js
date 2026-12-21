// Binding degli eventi UI (filtri, riprova, ricerca).
Object.assign(StandingsApp.prototype, {
  bindFilterButtons() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const criteria = button.dataset.criteria;
        this.sortTable(criteria);
      });
    });
  },

  bindRetryButton() {
    document
      .getElementById("retry-button")
      .addEventListener("click", () => this.loadTeamsData());
  },

  bindSearch() {
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        this.searchTeams(searchInput.value);
      });
    }
  },
});
