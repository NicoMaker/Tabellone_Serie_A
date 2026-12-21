// Testo del riepilogo stagioni da condividere.
Object.assign(SerieATabelloneApp.prototype, {
  shareSeasonsOnWhatsApp() {
    if (!this.seasonsData || this.seasonsData.length === 0) {
      alert("Carica prima i dati delle stagioni!");
      return;
    }

    let message = "*SERIE A - TABELLONE ARCHIVIO STAGIONI*\n";
    message += `Riepilogo completo\n`;
    message += `${"=".repeat(40)}\n\n`;

    this.seasonsData.forEach((season) => {
      const statusText = season.champion ? "COMPLETATA" : "IN CORSO";
      const championText = season.champion
        ? `\n   Campione: ${season.champion}`
        : "";

      message += `*${season.year}* - ${statusText}${championText}\n\n`;
    });

    message += `${"=".repeat(40)}\n`;
    message += `Tabellone Serie A - ${this.seasonsData.length} stagioni disponibili`;

    openWhatsApp(message);
  },
});
