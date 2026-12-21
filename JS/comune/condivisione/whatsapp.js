// Apre WhatsApp con il messaggio già compilato.
function openWhatsApp(message) {
  const whatsappURL = `https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
}
