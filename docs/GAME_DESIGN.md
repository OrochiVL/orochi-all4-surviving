# OROCHI: ALL 4 SURVIVING — Game Design Document
Version 2.0 — 12 December 2026

## 1. Vision
Third-person action-adventure and political thriller set in an alternate-history Angola, with a 2027 narrative horizon. Orochi reconstructs Jonas Savimbi and the two travel through a politically tense country, confronting memory, power, accountability and the cost of changing the future.

The game is fictional. Documented history, public records, testimony and invented events must be clearly distinguished.

## 2. Platforms
- Primary delivery: browser game.
- Targets: desktop, iOS and Android browsers.
- Streamer-friendly design is a product goal.
- Multiplayer, audience participation and Twitch/YouTube integrations are future phases, not current features.

## 3. Camera and controls
- Default: third-person free-follow camera for exploration.
- Alternate: close over-the-shoulder camera for aiming and confined spaces.
- A dedicated camera toggle must work on keyboard and touch.
- Mobile HUD: virtual movement stick, interaction, attack, special assist and camera toggle.
- Desktop: WASD, mouse look, interaction, attack, special assist and camera toggle.
- Controls must be remappable in a later accessibility pass.

## 4. Core pillars
1. Angolan identity: environments, language, music and lived experience are researched and represented with care.
2. Historical memory: the player encounters multiple perspectives and evidence.
3. Agency: choices affect trust, evidence and endings.
4. Action: responsive third-person movement, combat, combos and cinematic ally assist.
5. Accessibility: usable on mobile browsers and medium-spec computers.

## 5. Characters
- Orochi: playable protagonist.
- Jonas Savimbi: alternate-history reconstruction; mentor, map guide, adviser and powerful combo-triggered combat assist.
- Kira, Dario and Luna: fictional allies with distinct expertise and story arcs.
- Historical and contemporary public figures: use only in historically grounded or explicitly fictionalised scenes subject to legal review and likeness permissions.
- Direct-action boss enemies and invented criminal conduct should use fictional composite characters, not real people.

## 6. Narrative structure
- Prologue — The Last Day: fictional Parliament scene, Orochi reveal, emergency evacuation, freeze-frame and menu. This depicts the final chapter's opening.
- Mission 01 — O Regresso: Savimbi's reconstruction and tutorial.
- Mission 02 — Luanda Não Esquece: allies and urban exploration.
- Mission 03 — Os Arquivos do Poder: archives, historical evidence and contested memory.
- Mission 04 — A Rede: fictional corporate and political influence network.
- Mission 05 — Para Além da Capital: provincial stories.
- Mission 06 — O Sistema: institutional infiltration and choices.
- Mission 07 — A Sucessão: 2027 political-media storyline.
- Final Mission — O Presidente: return to the prologue and resolve earlier choices.

See docs/STORY_BIBLE_V2.md and docs/MISSION_PLAN_V2.md.

## 7. Savimbi assist system
- Successful combat actions build a combo meter.
- Full meter enables a special assist.
- Activation triggers a short cinematic entrance.
- Savimbi joins as a temporary AI ally and is intentionally very powerful and difficult to defeat.
- Assist has a defined duration, cooldown and clear visual/audio feedback.
- Player retains control of Orochi and remains responsible for objectives.

## 8. Technical baseline
The current Three.js prototype is retained as a technical foundation, not as the new story canon. Its old Kinaxixi/NEXA mission is a legacy sandbox and must be replaced gradually through a new vertical slice. Do not delete working controls or deployment configuration without testing.

## 9. Streaming and online roadmap
Future options:
- streamer-safe HUD and privacy mode;
- optional audience votes for non-critical choices;
- secure OAuth integration for supported streaming platforms;
- server-side session state and moderation;
- cloud saves and player accounts.

Never expose OAuth secrets or private tokens in browser code.

## 10. Production constraints
- Build and test in small increments.
- Keep the main branch deployable.
- Record meaningful commits.
- Test desktop and touch controls after every input/camera change.
- Do not present fictional allegations as facts.
- Obtain rights/permissions for likenesses, voice, archival photographs, music and trademarks before commercial release.
