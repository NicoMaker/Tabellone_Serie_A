// Rendering della tabella: svuota il tbody e aggiunge una riga per squadra.
Object.assign(StandingsApp.prototype, {
  loadTableData(teams) {
    const tableBody = document
      .getElementById("league-table")
      .getElementsByTagName("tbody")[0];
    tableBody.innerHTML = "";

    if (teams.length === 0) {
      this.showNoResults();
      return;
    }

    this.hideNoResults();

    teams.forEach((team, index) => this.createTeamRow(tableBody, team, index));
  },
});
