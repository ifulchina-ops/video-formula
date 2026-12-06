# Best AI Video Formula for Animation

[![make.fun competition](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![make.fun rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/noble-beacon-95/video-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![make.fun reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/noble-beacon-95/video-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A repeatable LOCK-3 formula for consistent AI animation: the same character, the same sound, and the same look in every scene.

The entry covers the full workflow — template, tools, and settings — plus per-scene prompts for a three-scene Milo story:

1. **Character lock** — a fixed character sheet, seed, and reference strength, with the character text reused verbatim in every scene.
2. **Sound lock** — a fixed voice, a constant rain bed, and one repeating piano motif, with sparkle chimes added only in scene 2.
3. **Quality lock** — fixed 9:16 format, frame rate, scene length, motion level, camera move, and a constant style suffix.

Only the action and light change between scenes; everything else carries over, and frame 1 of each scene is checked against the sheet to reject drift.

## Run

```bash
bun run main.ts
# or
node --experimental-strip-types main.ts
```

This writes the formula to `/output/entry.txt` (UTF-8, 1–1000 characters).
