# OROCHI: ALL 4 SURVIVING — Production Roadmap
Version 2.0 — 12 December 2026

## Current baseline
The published Three.js prototype is a technical sandbox. It proves basic browser 3D, movement, enemies, pickups and touch controls. Its former 2099/NEXA storyline is no longer the proposed canon. Preserve the code and deployment while building the Angola vertical slice in controlled commits.

## Phase 1 — Narrative foundation
- [x] Establish Angola alternate-history direction.
- [x] Create historical timeline and character research register.
- [x] Create Story Bible v2.
- [x] Create mission production breakdown v2.
- [ ] Source-check detailed historical scenes and dates.
- [ ] Complete legal/likeness clearance register.
- [ ] Lock character biographies and dialogue outlines.

## Phase 2 — Mission 01 vertical slice: O Regresso
- [x] New mission scene: secret reconstruction facility (blockout only).
- [x] Orochi player controller and placeholder character (temporary geometry).
- [x] Savimbi mentor dialogue and tutorial prompts (initial implementation).
- [x] Third-person free-follow camera.
- [x] Over-the-shoulder camera and camera toggle.
- [x] Combo meter and special-assist activation.
- [x] Savimbi temporary AI ally, cinematic entrance and duration/cooldown (basic AI).
- [x] Mission objective and completion state, including defeat/retry flow.
- [x] Mobile control layout including camera and assist buttons.
- [ ] Desktop/mobile browser test and performance pass.
- [x] Distinct enemy archetypes: fast rusher, ranged marksman, heavy attacker and standard guard.
- [x] Threat count and role-specific radar markers.
- [x] Companion protection limited to Savimbi's nearby combat presence.

### Current implementation note — 12 December 2026
Mission 01 now has a playable technical blockout with movement, two camera modes, camera-centred shooting, ammunition/reload, enemy wind-up attacks, dodge/invulnerability, combo-based Savimbi support, three optional evidence records, radar, mission completion and defeat/retry. This is not a production-ready vertical slice: art, animation, audio, level design, save/load, full dialogue, balance, accessibility and real desktop/mobile browser QA remain open.

## Phase 3 — Prologue cinematic
- [ ] Parliament-inspired fictional environment blockout.
- [ ] Cinematic timeline, camera cuts and freeze-frame.
- [ ] Main menu overlay and New Game transition to Mission 01.
- [ ] Skip/replay cinematic controls.
- [ ] Mobile-safe menu layout.

## Phase 4 — Narrative systems
- [ ] Dialogue and branching choice framework.
- [x] Evidence collection with provisional source notes; evidence validation remains future work.
- [ ] Map and mission selection.
- [x] Basic companion follow/combat/cooldown state; reputation system remains future work.
- [ ] Save/load progress.

## Phase 5 — Missions and environments
- [ ] Mission 02: Luanda Não Esquece.
- [ ] Mission 03: Os Arquivos do Poder.
- [ ] Mission 04: A Rede.
- [ ] Mission 05: Para Além da Capital.
- [ ] Mission 06: O Sistema.
- [ ] Mission 07: A Sucessão.
- [ ] Final Mission: O Presidente.

## Phase 6 — Production quality
- [ ] Character models, animation and voice.
- [ ] Environment art and optimisation.
- [ ] Original sound and licensed music.
- [ ] Accessibility and localisation.
- [ ] Device performance profiling.

## Phase 7 — Online and streamer features
- [ ] Backend and cloud saves.
- [ ] Streamer-safe mode.
- [ ] Optional audience participation in non-critical choices.
- [ ] Secure platform authentication and moderation.
- [ ] Privacy, security and abuse testing.

## Release gates
Do not move to the next major phase until:
1. The current build launches from the published URL.
2. Desktop and mobile controls work.
3. No blocking JavaScript errors remain.
4. New functionality is documented and committed.
5. The main branch remains deployable.
