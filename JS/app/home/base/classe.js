// Classe principale della Home (Archivio Stagioni): stato e riferimenti DOM.
// Le funzionalità sono aggiunte dagli altri file tramite Object.assign.
class SerieATabelloneApp {
  constructor() {
    this.seasonsGrid = document.getElementById("seasonsGrid");
    this.seasonsData = null;
  }

  init() {
    console.log("Inizializzazione Tabellone - Archivio Stagioni");
    initTheme();
    this.loadSeasons();
    this.initOnlineStatusHandling();
    this.initWhatsAppButton();
  }
}
