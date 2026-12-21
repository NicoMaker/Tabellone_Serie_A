// Classe principale della pagina Stagione (Classifica): stato e URL dei dati.
// Le funzionalità sono aggiunte dagli altri file tramite Object.assign.
class StandingsApp {
  constructor() {
    this.teamsData = [];
    this.criteriaLabels = {};
    this.zonesData = {};
    this.currentSortCriteria = "points";
    this.currentFilter = "all";
    this.searchTerm = "";

    this.teamDataUrl = document.getElementById("teamdata").getAttribute("link");
    this.zoneDataUrl = document.getElementById("zonedata").getAttribute("link");
  }

  init() {
    initTheme();
    this.bindFilterButtons();
    this.bindRetryButton();
    this.bindSearch();
    this.bindWhatsAppButton();
    this.loadTeamsData();
  }
}
