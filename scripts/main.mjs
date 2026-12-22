// Sunkissed — Tavern and Inn (Arcano Lab): a Westruun battle map for Foundry VTT v14 + dnd5e.
// The scene, actors, journals and playlists come from the Adventure compendium "Sunkissed — Tavern and Inn" (Compendium tab -> Import).
const MOD = "arcano-sunkissed", CENA = "SunkissedCenaV4a";
Hooks.once("ready", () => {
  if (!game.users.activeGM?.isSelf || game.scenes.get(CENA)) return;
  ui.notifications.info("Sunkissed: open the “Sunkissed — Tavern and Inn” compendium (Compendium tab), click the adventure, then Import to create the scene, NPCs and journals.", {permanent: true});
});

/* This module's journals use the light (parchment) theme without changing the rest of Foundry. If the Westruun module is active, it already handles this. */
Hooks.on("renderJournalEntrySheet", (app, el) => {
  const doc = app.document ?? app.entry; if (!doc?.flags?.[MOD] || game.modules.get("arcano-westruun")?.active) return;
  const e = el instanceof HTMLElement ? el : app.element; if (!e?.classList) return;
  e.classList.add("aw-diario"); e.classList.remove("theme-dark"); e.classList.add("themed", "theme-light");
});

/* Levels: PLAYERS can't interact with tokens on ANOTHER floor (only in this module's scenes). */
Hooks.on("refreshToken", token => {
  if (game.user.isGM || !canvas.scene?.flags?.[MOD]) return;
  const nv = canvas.level?.id, doNivel = token.document.level, outro = !!(nv && doNivel && doNivel !== nv);
  if (outro) { token.eventMode = "none"; token.interactive = false; for (const k of ["nameplate", "tooltip", "bars", "border"]) if (token[k]) token[k].visible = false; }
  else if (token.eventMode === "none") { token.eventMode = "static"; token.interactive = true; }
});
