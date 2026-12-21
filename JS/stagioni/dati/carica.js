// Caricamento dei file JSON (squadre, criteri, zone).
Object.assign(StandingsApp.prototype, {
  async loadTeamsData() {
    try {
      this.showLoading(true);
      this.hideError();
      this.hideNoResults();

      const teamsResponse = await fetch(this.teamDataUrl);
      if (!teamsResponse.ok)
        throw new Error("Errore nel caricamento dei dati delle squadre");
      this.teamsData = await teamsResponse.json();

      this.updateTeamStats(this.teamsData.teams);

      const labelsResponse = await fetch("../../json/criteri.json");
      if (!labelsResponse.ok)
        throw new Error("Errore nel caricamento delle etichette");
      this.criteriaLabels = await labelsResponse.json();

      const zonesResponse = await fetch(this.zoneDataUrl);
      if (!zonesResponse.ok)
        throw new Error("Errore nel caricamento dei dati delle zone");
      this.zonesData = await zonesResponse.json();

      // Avvia sempre con ordinamento per punti
      this.currentSortCriteria = "points";
      this.sortTable("points");
      this.generateLegend();
      this.updateFooterDate();
      this.showLoading(false);
    } catch (error) {
      console.error("Errore nel caricamento dei dati:", error);
      this.showError();
      this.showLoading(false);
    }
  },
});
