// Data nel footer: fine stagione se c'è un campione, altrimenti oggi.
Object.assign(StandingsApp.prototype, {
  updateFooterDate() {
    const footer = document.getElementById("info");
    if (!footer) return;

    const footerText = footer.querySelector("p");
    if (!footerText) return;

    const seasonHasChampion =
      this.teamsData.champion && this.teamsData.champion.trim() !== "";

    footerText.textContent = seasonHasChampion
      ? `© Info Serie A ${this.teamsData.endDate}`
      : `© Info Serie A ${formatTodayIT()}`;
  },
});
