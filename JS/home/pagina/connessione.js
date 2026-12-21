// Ricarica le stagioni quando torna la connessione.
Object.assign(SerieATabelloneApp.prototype, {
  initOnlineStatusHandling() {
    window.addEventListener("online", () => {
      console.log("Connessione ripristinata");
      this.loadSeasons();
    });

    window.addEventListener("offline", () => {
      console.log("Connessione persa");
    });
  },
});
