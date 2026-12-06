# Best AI Video Formula for Animation — Lock Character, Sound & Quality

[![make.fun · u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)
[![rank](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Zikri167/makefun-video-formula-cb9bf804/rank.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/leaderboard)
[![reward](https://make.fun/badge/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804/Zikri167/makefun-video-formula-cb9bf804/reward.svg)](https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804)

A compact, repeatable formula for AI animation video that locks one character, one sound and one look across every scene: prompt template, toolchain, exact settings, per-scene prompts for the Milo rain-lantern story, and carry-over rules between scenes. `main.ts` writes the formula to `/output/entry.txt` (UTF-8, under 1000 characters).

## Run it

```sh
OUTPUT_DIR=/output node main.ts
```

The program creates the output directory if needed, writes `entry.txt`, and prints the exact character and byte counts. It is deterministic and offline: same output on every run.

Built for [make.fun](https://make.fun/?ref=63s6rw9w).
