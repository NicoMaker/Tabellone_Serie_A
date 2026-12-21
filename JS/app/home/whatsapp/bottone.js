// Collegamento del pulsante di condivisione.
Object.assign(SerieATabelloneApp.prototype, {
  initWhatsAppButton() {
    const whatsappBtn = document.getElementById("whatsapp-share-seasons-btn");
    if (whatsappBtn) {
      whatsappBtn.addEventListener("click", () =>
        this.shareSeasonsOnWhatsApp(),
      );
    }
  },
});
