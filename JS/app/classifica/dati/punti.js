// Calcolo di punti e partite giocate.
Object.assign(StandingsApp.prototype, {
  updateTeamStats(teams) {
    teams.forEach((team) => {
      const pointsFromWins = team.wins * 3;
      const pointsFromDraws = team.draws * 1;
      const totalPoints = pointsFromWins + pointsFromDraws;

      team.points = totalPoints;
      team.matchesPlayed = team.wins + team.draws + team.losses;
    });
  },
});
