// Costruzione di una singola riga della classifica.
Object.assign(StandingsApp.prototype, {
  createTeamRow(tableBody, team, index) {
    const goalDifference = team.goalsFor - team.goalsAgainst;

    const row = tableBody.insertRow();
    const position = index + 1;
    const zone = this.getTeamZone(position);

    if (zone !== "none") row.classList.add(`${zone}-zone`);
    row.dataset.zone = zone;

    const positionCell = row.insertCell();
    positionCell.textContent = position;
    positionCell.classList.add("pos-col");

    const teamCell = row.insertCell();
    teamCell.innerHTML = `<img src="../../${team.image}" alt="${team.name}" class="team-logo-small" loading="lazy" decoding="async"> ${team.name}`;
    teamCell.classList.add("team-col");

    const pointsCell = row.insertCell();
    pointsCell.textContent = team.points;
    pointsCell.classList.add("pts-col");

    row.insertCell().textContent = team.matchesPlayed;
    row.insertCell().textContent = team.wins;
    row.insertCell().textContent = team.draws;
    row.insertCell().textContent = team.losses;
    row.insertCell().textContent = team.goalsFor;
    row.insertCell().textContent = team.goalsAgainst;

    const goalDifferenceCell = row.insertCell();
    const goalDifferenceText =
      goalDifference > 0 ? `+${goalDifference}` : goalDifference.toString();
    goalDifferenceCell.textContent = goalDifferenceText;
    goalDifferenceCell.classList.add("goal-difference-col");
    goalDifferenceCell.dataset.value = goalDifferenceText;
  },
});
