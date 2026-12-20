# MOONWHALE ESCORT — draft a 90-metre sky-whale's slipstream, shepherd 48 herds through 1,728 migration legs, 96 sky-reefs, 12 whale kinds, 20 refits

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/nnt94/moonwhale-escort-makefun/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/nnt94/moonwhale-escort-makefun/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

No mailbag, no courier route: the great moonwhales are migrating
through the cloud-sea, and every herd's calf flies the long way home
behind its mother. You are the escort pilot in a little twin-prop
shepherd plane. The mother whale is ninety metres of living weather —
stay inside the glowing slipstream ribbon pouring off her flukes and
the wake carries you: speed climbs, the calf keeps pace, and the
plankton-light streaming through the ribbon feeds your lamps. Stray
out of the ribbon and the cloud-sea drags at you, the calf falls
behind, and the harpoon drones circling the herd get their chance.

Thread each leg's sky-reef ring with the calf in tow, scoop
plankton-light to keep the herd calm, and bring all 48 herds home:
48 migrations of 36 legs each is 1,728 legs across 9 named sky-seas,
past 96 named sky-reefs, beside 12 kinds of whale, with 20 refits
(five systems, four tiers each) and 60 feats to earn. Crosswinds,
storm walls, jellyfish drifts and drone packs change every leg, and
each leg ends with a graded landing on the reef runway while the
mother circles overhead singing.

Everything is drawn in code on one canvas: the whale's barnacled
flank and slow-beating flukes filling half the sky, her calf tucked
in the ribbon, bioluminescent reef coral, cloud-sea swells far
below, and a lit instrument panel showing altitude, speed and
heading. A WebAudio synth hums the props, breathes the whale-song
and chimes each ring. No image files, no libraries, no network.

## How to play

- **Arrows / WASD** — climb, dive and bank. **Mouse** steers too.
- **Shift / W** throttle up, **S / Ctrl** throttle down, **Space**
  flare for the reef landing.
- Stay in the **slipstream ribbon** behind the mother whale: inside
  it you gain speed and the calf keeps up; outside, drag slows you
  and the calf drifts toward the drones.
- Fly through the **sky-reef ring** on each leg, gather
  **plankton-light**, then land on the **reef runway** (slow, level,
  gear down with **G**) for a graded touchdown.
- Between migrations, spend plankton-light on **20 refits**; the
  campaign map tracks all **48 herds × 36 legs = 1,728 legs**.

Open `game/index.html` in a desktop browser — it plays offline from
its own files. `main.ts` (Node 22) writes `game/`, `screenshots/`
and `dossier.json` to the output directory for the make.fun harness.
