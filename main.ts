// Entry point for the Pump.fun Bot Sprint (net-PnL ranking).
// The grader mounts this repo at /bot and runs `node /bot/main.ts`; the bot
// speaks the agent-fun/replay/v2 JSON-lines protocol on stdin/stdout via
// the vendored SDK (vendor/makefun-bot.ts, byte-identical to the kit's).
// The strategy itself lives in strategy.ts, shared with the Sharpe sprint
// entry and parameterised here for net PnL.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, PNL_PARAMS } from './strategy.ts';

await runBot(createStrategy(PNL_PARAMS));
