# OROCHI: ALL 4 SURVIVING

Third-person action-adventure and political thriller in an alternate-history Angola. The project targets desktop and mobile browsers, with a long-term streamer-friendly direction.

## Current status
The repository preserves the original NEXA/NEON/Kinaxixi sandbox as a technical baseline. The Angola story version is being developed separately in `v2.html` / `v2.js` as a Mission 01 vertical slice. It remains a prototype: procedural placeholder characters, blockout environment and no final art, voice acting or authored cinematic assets.

## Narrative documents
- `docs/STORY_BIBLE_V2.md` — new story canon and characters.
- `docs/HISTORICAL_TIMELINE_AND_CAST.md` — historical timeline, public-figure research register and portrayal rules.
- `docs/MISSION_PLAN_V2.md` — mission-by-mission production breakdown.
- `docs/GAME_DESIGN.md` — gameplay and technical design.
- `docs/ROADMAP.md` — staged production plan.

## Planned first playable slice
**Mission 01 — O Regresso**
- Orochi explores a secret reconstruction facility.
- Jonas Savimbi returns in the alternate-history premise.
- Savimbi becomes mentor, guide and map adviser.
- The player learns movement, interaction and camera controls.
- A combo meter unlocks Savimbi's cinematic combat assist.
- Desktop and mobile controls are supported.

The opening Parliament sequence is a prologue showing the final chapter's crisis. It freezes into the main menu; starting a new game takes the player back to Mission 01.

## Run the Angola story prototype (Mission 01)
1. Start a local server in the project directory: `python3 -m http.server 8000`
2. Open `http://localhost:8000/v2.html`.
3. Internet access is required for the Three.js CDN import.

## Run the legacy technical sandbox
1. Start a local server in the project directory:
   `python3 -m http.server 8000`
2. Open `http://localhost:8000`.
3. A modern browser and Internet access are required for the current Three.js CDN import.

## Mission 01 prototype controls
Desktop:
- WASD: move
- Mouse: look around
- E: interact with the terminal, optional archive records and exit
- Space: fire
- Shift: dodge with brief invulnerability (2.6-second cooldown)
- R: reload (24-round magazine, 96 reserve)
- F: call Savimbi when combo is full
- G or C: switch camera

Mobile:
- Virtual joystick: move
- Drag the right side of the game view: look around
- On-screen buttons: interact, fire, reload, dodge, camera and Savimbi assist

The three optional archive records unlock after activating the terminal. They are fictional story clues, not real historical documents. The dodge is a short evasive dash with brief invulnerability and a cooldown.

## Production principles
- Preserve a deployable main branch.
- Build in small, testable increments.
- Keep documented history separate from invented scenes.
- Use fictional composite characters for invented criminal conduct and direct-action boss encounters.
- Obtain appropriate rights for likenesses, voice, photographs, music and trademarks before commercial release.
- Do not introduce pay-to-win mechanics.
