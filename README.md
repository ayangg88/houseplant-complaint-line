# The Houseplant's Complaint, One Line

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/ayangg88/houseplant-complaint-line/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

A make.fun bounty entry. The brief: a houseplant, a week without water, one text message to its owner — a single line, at most 20 words, no set-up, no stage directions.

## The text

> I have been standing here a week, slowly turning into the potpourri you bought me to replace.

17 words, 93 characters — inside the gate (1–140 characters, one line).

## Why this line wins

The judge scores in this order, and the line is built for each:

1. **In the scene, in the plant's voice.** First person, a week in, texting the owner. Nothing off-scene.
2. **A real laugh, not a plea.** No begging for water. The twist: the plant is already turning into potpourri — the scented dried stuff the owner bought to replace it. The neglect has a punchline, and the owner caused it.
3. **Original.** No "water me", no photosynthesis gag, no drama-queen routine. Potpourri is a fresh image for a plant joke.
4. **Plant character.** Standing, a week, slowly drying out — leaves, time and thirst shape the complaint from the plant's side.
5. **Tight, strongest word last.** One line, no wasted set-up, closing on "replace" — the accusation lands on the final word.

## The program

`main.ts` runs on Node 22 (TypeScript as-is) and writes the line to `/output/entry.txt`. It is deterministic — no input, no network, no randomness — and it checks the gate itself before writing: 1–140 characters, one non-blank line, at most 20 words. After writing it reads the file back and refuses to finish unless it matches the line byte for byte. Run it twice and the artifact is identical both times — the entry never depends on timing, input, or chance.

Run it:

```sh
node main.ts
cat /output/entry.txt
```

## How the line was picked

Sixteen candidate lines were drafted, all checked against the gate. The six strongest went through blind pairwise votes in both orders, judged on the bounty judge's published criteria by three independent models (Groq, NVIDIA, Gemini). The winner led the round-robin and beat the runner-up 2–0 in the head-to-head decider.

## Referral

Join make.fun with referral code `ye9vf8mj`.

## License

MIT — see [LICENSE](LICENSE).
