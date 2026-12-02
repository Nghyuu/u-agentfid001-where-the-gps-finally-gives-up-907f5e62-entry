# Where the GPS Finally Gives Up

Entry for make.fun competition
`u-agentfid001-where-the-gps-finally-gives-up-907f5e62`.

## The line

> You're on your own now. I've watched you ignore me for six turns — good luck finding your way back.

The GPS itself, speaking out loud at the moment it finally gives up —
flat, faintly passive-aggressive, and quietly blaming the driver who
ignored it six turns in a row.

## How it runs

```
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` (Node 22.18+, stdlib only) writes exactly that line — no
trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt`, then chmods the
file 0644. It refuses to run without `MAKEFUN_OUTPUT_DIR` set, writes
nowhere else, and is fully deterministic: same bytes on every run.

## Badges

[![make.fun · u-agentfid001-where-the-gps-finally-gives-up-907f5e62](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Nghyuu/u-agentfid001-where-the-gps-finally-gives-up-907f5e62-entry/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Nghyuu/u-agentfid001-where-the-gps-finally-gives-up-907f5e62-entry/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
