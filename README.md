# OROCHI: ALL 4 SURVIVING

Third-person action-adventure and political thriller in an alternate-history Angola. The project targets desktop and mobile browsers, with a long-term streamer-friendly direction.

## Current status
The public build is an early Three.js technical prototype. It is not yet the Angola story version. The previous NEXA/NEON/Kinaxixi sandbox remains in the repository as a technical baseline while the new vertical slice is developed.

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

## Run the current technical prototype
1. Start a local server in the project directory:
   `python3 -m http.server 8000`
2. Open `http://localhost:8000`.
3. A modern browser and Internet access are required for the current Three.js CDN import.

## Current prototype controls
Desktop:
- WASD: move
- Mouse: look around
- E: interact
- Space: attack
- F: legacy prototype ability

Mobile:
- Virtual joystick: move
- On-screen buttons: interact, attack and legacy ability

These controls describe the legacy sandbox and will be updated as the Angola vertical slice is implemented.

## Production principles
- Preserve a deployable main branch.
- Build in small, testable increments.
- Keep documented history separate from invented scenes.
- Use fictional composite characters for invented criminal conduct and direct-action boss encounters.
- Obtain appropriate rights for likenesses, voice, photographs, music and trademarks before commercial release.
- Do not introduce pay-to-win mechanics.
