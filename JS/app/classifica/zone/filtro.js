// Filtro della classifica per zona.
Object.assign(StandingsApp.prototype, {
  filterTableByZone(zone) {
    this.currentFilter = zone;
    this.highlightLegendItem(zone);

    const rows = document.querySelectorAll("#league-table tbody tr");

    if (zone === "champions") {
      rows.forEach((row) => {
        if (
          row.dataset.zone === "champions" ||
          row.dataset.zone === "championship"
        ) {
          row.style.display = "";
        } else {
          row.style.display = "none";
        }
      });
      return;
    }

    if (zone === "all") {
      rows.forEach((row) => {
        row.style.display = "";
      });
      return;
    }

    rows.forEach((row) => {
      if (row.dataset.zone === zone) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });
  },

  highlightLegendItem(zone) {
    const legendItems = document.querySelectorAll(".legend-item");
    legendItems.forEach((item) => {
      item.classList.remove("selected-legend");
    });

    if (zone !== "all") {
      const selectedItem = document.querySelector(`.legend-item.${zone}`);
      if (selectedItem) selectedItem.classList.add("selected-legend");
    }
  },
});
