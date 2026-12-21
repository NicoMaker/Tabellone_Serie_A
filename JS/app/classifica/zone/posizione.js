// Zona e etichetta in base alla posizione in classifica.
Object.assign(StandingsApp.prototype, {
  getTeamZone(position) {
    if (!this.zonesData.zones) return "none";

    for (const zone of this.zonesData.zones)
      if (zone.positions.includes(position)) return zone.name;

    return "none";
  },

  getZoneLabel(zone) {
    if (!this.zonesData.zones) return "";

    const zoneObj = this.zonesData.zones.find((z) => z.name === zone);
    return zoneObj ? zoneObj.label : "";
  },
});
