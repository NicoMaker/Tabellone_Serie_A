// Ordinamento della classifica per criterio scelto.
Object.assign(StandingsApp.prototype, {
  sortTable(criteria) {
    this.currentSortCriteria = criteria;

    const sortedTeams = this.sortTeamsByCriteria(
        this.teamsData.teams,
        criteria,
      ),
      filteredTeams = this.filterTeamsBySearchTerm(sortedTeams);

    this.loadTableData(filteredTeams);
    this.highlightSelectedButton(criteria);
    this.displaySortingCriteria(criteria);

    if (this.currentFilter !== "all")
      this.filterTableByZone(this.currentFilter);
  },

  sortTeamsByCriteria(teams, criteria) {
    // Raggruppa per punti per poter calcolare i tiebreaker nel contesto corretto
    const grouped = {};
    teams.forEach((t) => {
      const key = t.points;
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(t);
    });

    return [...teams].sort((a, b) => {
      const aGoalDifference = a.goalsFor - a.goalsAgainst,
        bGoalDifference = b.goalsFor - b.goalsAgainst;

      switch (criteria) {
        case "points":
          return this.sortByPoints(
            a,
            b,
            aGoalDifference,
            bGoalDifference,
            grouped,
          );
        case "goalDifference":
          return this.sortByGoalDifference(aGoalDifference, bGoalDifference);
        case "name":
          return this.sortByName(a, b);
        case "goalsAgainst":
          if (a.goalsAgainst !== b.goalsAgainst)
            return a.goalsAgainst - b.goalsAgainst;
          return b.points - a.points;
        case "losses":
          if (a.losses !== b.losses) return a.losses - b.losses;
          return b.points - a.points;
        default:
          return this.sortByOtherCriteria(a, b, criteria);
      }
    });
  },
});
