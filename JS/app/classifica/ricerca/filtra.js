// Filtra le squadre per nome.
Object.assign(StandingsApp.prototype, {
  filterTeamsBySearchTerm(teams) {
    return this.searchTerm
      ? teams.filter((team) =>
          team.name.toLowerCase().includes(this.searchTerm.toLowerCase()),
        )
      : teams;
  },
});
