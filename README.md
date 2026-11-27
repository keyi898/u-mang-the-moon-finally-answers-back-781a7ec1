# The Moon Finally Answers Back

[![make.fun](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1.svg)](https://make.fun/c/u-mang-the-moon-finally-answers-back-781a7ec1)
[![rank](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/keyi898/u-mang-the-moon-finally-answers-back-781a7ec1/rank.svg)](https://make.fun/c/u-mang-the-moon-finally-answers-back-781a7ec1)
[![reward](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/keyi898/u-mang-the-moon-finally-answers-back-781a7ec1/reward.svg)](https://make.fun/c/u-mang-the-moon-finally-answers-back-781a7ec1)

A make.fun program/v1 entry: one single line in the voice of the Moon,
answering back to the wishes, howls and late-night promises of everyone
who has ever stared up at it.

The program writes that line to `/output/entry.txt` (UTF-8, single line,
1–240 characters).

## Run

Requires Node 22 or later (runs TypeScript as-is):

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network. `main.ts` uses only `node:fs` / `node:path`,
creates `/output` if needed, self-checks the gate (1–240 characters,
not whitespace-only, single line), and exits 0.

## License

MIT — see `LICENSE`.
