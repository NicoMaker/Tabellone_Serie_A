// Comparatori dei singoli criteri di ordinamento.
Object.assign(StandingsApp.prototype, {
  sortByPoints(a, b, aGoalDifference, bGoalDifference, grouped) {
    // 1. Punti
    if (a.points !== b.points) return b.points - a.points;

    // 2. Scontri diretti (tiebreaker manuale) — solo se a pari punti
    const group = grouped[a.points] || [];
    if (
      group.length > 1 &&
      this.teamsData.tiebreakers &&
      this.teamsData.tiebreakers.length > 0
    ) {
      const scoreA = this.getTiebreakerScore(a.name, group);
      const scoreB = this.getTiebreakerScore(b.name, group);
      if (scoreA !== scoreB) return scoreA - scoreB; // meno sconfitte = meglio
    }

    // 3. Partite giocate (meno = meglio, ha una gara in mano)
    if (a.matchesPlayed !== b.matchesPlayed)
      return a.matchesPlayed - b.matchesPlayed;

    // 4. Differenza reti globale
    if (aGoalDifference !== bGoalDifference)
      return bGoalDifference - aGoalDifference;

    // 5. Gol fatti
    if (a.goalsFor !== b.goalsFor) return b.goalsFor - a.goalsFor;

    // 6. Gol subiti
    if (a.goalsAgainst !== b.goalsAgainst)
      return a.goalsAgainst - b.goalsAgainst;

    // 7. Alfabetico
    return a.name.localeCompare(b.name);
  },

  sortByGoalDifference(aGoalDifference, bGoalDifference) {
    return bGoalDifference - aGoalDifference;
  },

  sortByName(a, b) {
    return a.name.localeCompare(b.name);
  },

  sortByOtherCriteria(a, b, criteria) {
    return (b[criteria] || 0) - (a[criteria] || 0);
  },
});
