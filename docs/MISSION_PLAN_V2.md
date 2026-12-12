# OROCHI: ALL 4 SURVIVING
## Mission production breakdown — Version 2.0

This document turns the story bible into production tasks. Mission locations are fictionalised or composite until location research and permissions are complete.

## Prologue — The Last Day
**Purpose:** establish the mystery and the final-stakes frame.
**Playable status:** planned; not yet implemented in the browser build.
**Environment:** National Assembly-inspired chamber, corridors and evacuation area.
**Sequence:** formal meeting ambience → Orochi enters masked → identity reveal → emergency and evacuation → freeze-frame → title → main menu.
**Required assets:** chamber blockout, podium, seating, character silhouettes, Orochi mask, cinematic camera rails, sound design, menu overlay.
**Acceptance criteria:** scene plays on desktop and mobile; menu buttons are accessible; no confusing transition; scene can be skipped after first viewing.

## Mission 01 — O Regresso
**Purpose:** first playable mission and tutorial; introduce Savimbi as guide and combat assist.
**Environment:** underground reconstruction laboratory and exterior exit.
**Gameplay beats:**
1. Explore the facility and find the power/control room.
2. Discover a collection of historical records with source labels.
3. Activate the fictional reconstruction device.
4. Cinematic reveal of Savimbi.
5. Dialogue scene: Savimbi challenges Orochi's assumptions and explains that history cannot be reduced to revenge.
6. Movement and camera tutorial.
7. Interaction and evidence tutorial.
8. Basic combat encounter against fictional security drones/guards.
9. Combo tutorial and Savimbi assist demonstration.
10. Exit to the Luanda map briefing.

**Savimbi assist design:**
- Combo meter grows from successful gameplay actions, not idle waiting.
- At full meter, the assist button becomes available.
- Activation triggers a short cinematic camera beat, then Savimbi joins as a temporary AI ally.
- Savimbi is deliberately very powerful and difficult to defeat, as requested.
- Assist duration and recharge are tuned for spectacle without making ordinary combat irrelevant.
- Mobile and desktop both expose the same ability.
- The sequence ends with a distinctive sound cue and camera return.

**Current prototype implementation:** terminal interaction; three optional fictional archive records, unlocked after the terminal, with collection tracking and evidence HUD; first Savimbi reveal as a persistent following mentor; third-person and over-shoulder cameras; keyboard and touch movement/look; hitscan weapon with muzzle flash, recoil, a 24-round magazine, reserve ammunition and reload; enemies with health bars, flanking movement and telegraphed attacks; timed player dodge with brief invulnerability and cooldown; temporary Savimbi ranged-combat assist; collision against selected cover props; live tactical radar showing player, threats, Savimbi and route markers; exit unlock and local completion flag; procedural browser sound cues and damage feedback.

**Known gaps before this mission can be called finished:** authored character models and rigs, professional animations, actual voice and sound assets, full cinematic staging, richer level geometry and collision coverage, proper navigation/map, save/load progression UI, balancing and full desktop/mobile browser QA. The current prototype is a mechanics test, not a release-ready mission.

## Mission 02 — Luanda Não Esquece
**Environment:** composite urban district inspired by Luanda.
**Gameplay:** exploration, conversations, optional evidence, first ally recruitment.
**Required systems:** dialogue triggers, interaction prompts, map markers, simple quest state.

## Mission 03 — Os Arquivos do Poder
**Environment:** public archive, newsroom and records room.
**Gameplay:** document comparison, evidence board, timeline reconstruction.
**Required systems:** evidence metadata, source reliability labels, optional testimony.
**Historical sensitivity:** the 27 May 1977 content must include multiple sourced perspectives and a review by an Angola-history researcher.

## Mission 04 — A Rede
**Environment:** commercial district and fictional corporate office.
**Gameplay:** stealth, investigation, fictional fixer boss encounter.
**Required systems:** alert states, cover, non-lethal options, boss phases.

## Mission 05 — Para Além da Capital
**Environment:** first researched provincial location.
**Gameplay:** travel, local quests, community stories and environmental storytelling.
**Required systems:** route map, vehicle or travel transition, region-specific NPCs.

## Mission 06 — O Sistema
**Environment:** fictional institutional complex.
**Gameplay:** infiltration, document extraction, ally coordination and choice consequences.
**Required systems:** branching objectives, stealth, companion commands.

## Mission 07 — A Sucessão
**Environment:** campaign media centre, public event and fictional political offices.
**Gameplay:** investigate public claims, protect sources, decide what to publish.
**Required systems:** reputation, evidence threshold, public-response state.
**Rule:** public officials can appear in public-facing or legally cleared scenes; invented crimes and direct boss fights belong to fictional composite characters.

## Final Mission — O Presidente
**Environment:** return to the prologue's Parliament-inspired set.
**Gameplay:** narrative payoff, choice consequences and multiple endings.
**Required systems:** state checks from earlier missions, cinematic branching and ending recap.

## Production order
1. Lock story bible and character register.
2. Build Mission 01 as a vertical slice.
3. Validate camera toggle and mobile controls.
4. Implement Savimbi combo assist.
5. Add first dialogue and evidence interaction.
6. Build prologue cinematic after core camera and scene tools are stable.
7. Expand to Missions 02–07.
8. Add online saves and streamer features only after the single-player loop is stable.
