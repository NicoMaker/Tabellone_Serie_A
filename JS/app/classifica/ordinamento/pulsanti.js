// Pulsante selezionato e testo "Ordinato per".
Object.assign(StandingsApp.prototype, {
  highlightSelectedButton(criteria) {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((button) => {
      button.classList.remove("selected");
      if (button.dataset.criteria === criteria)
        button.classList.add("selected");
    });
  },

  displaySortingCriteria(criteria) {
    const sortingText = document
      .getElementById("sorting-criteria")
      .querySelector("span");
    sortingText.textContent =
      this.criteriaLabels[criteria] || "Nessun criterio selezionato";
  },
});
