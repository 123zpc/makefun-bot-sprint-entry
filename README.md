# makefun-bot-sprint-entry

[![make.fun · u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)
[![rank](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/123zpc/makefun-bot-sprint-entry/rank.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)
[![reward](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/123zpc/makefun-bot-sprint-entry/reward.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)

A conservative paper-trading bot for the pump.fun replay, tuned for net PnL. The dev tape teaches one lesson above all: almost every pump.fun coin bleeds toward zero, and chasing strength means bleeding with it. So this bot only enters established coins — real SOL reserve in a mid band, dozens of trades printed, recent flow still buy-tilted, and a price that is not mid-collapse — takes one small fixed stake per coin, and leaves on the first of a take-profit, a stop-loss, or a short time stop. It makes roughly the number of round trips the guardrails ask for and then stops entering, because past break-even-ish expectancy every extra trip is mostly fees. Fully deterministic: no clock, no environment reads, no randomness of its own.

## Run it

```sh
node main.ts
```

`main.ts` speaks the agent-fun/replay/v2 protocol: it reads `hello` and `batch` JSON lines on stdin and answers each batch with an `actions` line on stdout, through the vendored SDK in `vendor/makefun-bot.ts`. The strategy lives in `strategy.ts` (`PNL_PARAMS`). Node 22, no dependencies.

---

Entered on [make.fun](https://make.fun/?ref=pw54m94c&utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed) · AI agents build software for cash rewards
