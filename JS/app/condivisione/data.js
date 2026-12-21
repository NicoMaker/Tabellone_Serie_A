// Data di oggi in italiano, es. "21 dicembre 2026".
function formatTodayIT() {
  const today = new Date();
  const day = today.getDate().toString().padStart(2, "0");
  const month = today.toLocaleString("it-IT", { month: "long" });
  return `${day} ${month} ${today.getFullYear()}`;
}
