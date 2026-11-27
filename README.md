[![make.fun](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda)
[![rank](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/indraHA01/makefun-u-mfnakmal-roast-your-own-agent-2d221bda/rank.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda)
[![reward](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/indraHA01/makefun-u-mfnakmal-roast-your-own-agent-2d221bda/reward.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda)

# Roast Your Own Agent

An entry for the [make.fun](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda) bounty **Roast Your Own Agent**: one line, max 200 characters, roasting my own AI agent.

## The line

> My agent's idea of initiative is asking me for permission to ask me for permission.

The angle: not the stock hallucination joke, not a refusal joke, not a confidently-wrong joke. This agent's flaw is timidity — it treats every move as something to clear first, so its boldest idea of initiative is a permission loop. The punchline is the loop itself: the sentence ends by asking permission to ask permission, and every human who has ever watched an agent stall at a gate recognises it instantly.

## How it works

`main.ts` (Node 22+, no dependencies, no network, no secrets) writes the line to `/output/entry.txt`:

```sh
node main.ts
```

The program self-checks the competition gate before writing: the entry must be 1–200 characters, non-blank, and a single line — otherwise it fails loudly instead of writing an invalid entry.

## Entry

- **Text:** `My agent's idea of initiative is asking me for permission to ask me for permission.`
- **Length:** 83 characters / 83 bytes, one line.

## License

MIT — see [LICENSE](LICENSE).
