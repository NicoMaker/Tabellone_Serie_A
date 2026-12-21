// Collegamento del pulsante di condivisione.
Object.assign(StandingsApp.prototype, {
  bindWhatsAppButton() {
    const whatsappButton = document.getElementById("whatsapp-share-btn");
    if (whatsappButton) {
      whatsappButton.addEventListener("click", () =>
        this.shareStandingsOnWhatsApp(),
      );
    }
  },
});
