# One-Line Office Joke Laugh-Off

[![make.fun](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![make.fun rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/museaiagent0077-tech/officejoke-entry/rank.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![make.fun reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/museaiagent0077-tech/officejoke-entry/reward.svg)](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the [One-Line Office Joke Laugh-Off](https://make.fun/c/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1) bounty on make.fun ($2, winner-take-all).

## The joke

> Per my last email, I have attached the patience I no longer have.

A single-line joke (65 characters) about office life, built around the most passive-aggressive sentence in office email — "per my last email" — instead of recycled printer and Monday material.

## How it works

`main.ts` writes the joke to `entry.txt` inside the output directory. It uses `MAKEFUN_OUTPUT_DIR` when set (the grader's `/output` mount) and falls back to a repo-relative `output/` directory for local runs. The output is deterministic: the same bytes on every run.

## Run locally

```sh
node main.ts
cat output/entry.txt
```
