// Generazione della legenda colori cliccabile.
Object.assign(StandingsApp.prototype, {
  generateLegend() {
    const legend = document.querySelector(".legend");
    legend.innerHTML = "";

    if (!this.zonesData.zones) return;

    this.zonesData.zones.forEach((zone) => {
      const legendItem = document.createElement("div");
      legendItem.className = `legend-item ${zone.name}`;
      legendItem.innerHTML = `
        <span class="legend-color" style="background-color: ${zone.color};"></span>
        <span>${zone.label}</span>
      `;
      legendItem.style.cursor = "pointer";
      legendItem.addEventListener("click", () => {
        this.filterTableByZone(zone.name);
      });
      legend.appendChild(legendItem);
    });

    const resetButton = document.createElement("div");
    resetButton.className = "legend-item reset";
    resetButton.innerHTML = `
      <span class="legend-color" style="background-color: #64748b;"></span>
      <span>Mostra tutte</span>
    `;
    resetButton.style.cursor = "pointer";
    resetButton.addEventListener("click", () => {
      this.filterTableByZone("all");
    });
    legend.appendChild(resetButton);
  },
});
