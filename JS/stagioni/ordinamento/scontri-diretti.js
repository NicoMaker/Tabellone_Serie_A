// Tiebreaker manuali (scontri diretti) a pari punti.
Object.assign(StandingsApp.prototype, {
  // ─────────────────────────────────────────────────────────────────────
  // TIEBREAKER — scontri diretti manuali da points.json
  //
  // Nel JSON aggiungi (opzionale):
  // "tiebreakers": [
  //   ["Milan", "Roma"],        ← Milan batte Roma (primo = vince)
  //   ["Como", "Juventus"]      ← Como batte Juventus
  // ]
  //
  // Funziona solo quando due squadre hanno gli stessi punti.
  // Se non c'è nessuna regola per una coppia, si usa la differenza reti.
  // ─────────────────────────────────────────────────────────────────────

  /**
   * Dato un gruppo di squadre a pari punti, restituisce un indice di
   * priorità basato sui tiebreakers manuali definiti nel JSON.
   * Più basso = posizione migliore.
   *
   * L'algoritmo conta quante volte una squadra PERDE contro le altre del
   * gruppo: chi perde di meno va davanti.
   */
  getTiebreakerScore(teamName, group) {
    const tiebreakers = this.teamsData.tiebreakers || [];
    const groupNames = group.map((t) => t.name);

    let losses = 0;

    groupNames.forEach((opponent) => {
      if (opponent === teamName) return;

      // Cerca una regola che coinvolga questa coppia
      const rule = tiebreakers.find(
        (r) =>
          (r[0] === teamName && r[1] === opponent) ||
          (r[0] === opponent && r[1] === teamName),
      );

      if (rule) {
        // r[0] è il vincitore, r[1] è il perdente
        if (rule[1] === teamName) losses++;
      }
    });

    return losses;
  },
});
