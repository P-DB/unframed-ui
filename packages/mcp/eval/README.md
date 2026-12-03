# Agent eval

Measures how well an AI coding agent uses Unframed with and without help: the agent skill, the MCP server, or both. Claude Code gets the same tasks in each setup, and its output is graded.

```bash
npm run eval -w @unframed/mcp                                   # every task, every setup, once
npm run eval -w @unframed/mcp -- --repeats 3                    # more runs, steadier numbers
npm run eval -w @unframed/mcp -- --tasks html-signup --conditions baseline,mcp
npm run eval -w @unframed/mcp -- --model opus --concurrency 4
node packages/mcp/eval/regrade.mjs packages/mcp/eval/results/<date>.json   # grade past runs again
npm run eval -w @unframed/mcp -- --repeats 3 --resume eval/results/<date>.json   # finish a run that stopped
```

If the account hits a usage limit or is signed out, the eval stops at the first such error and saves what's done; `--resume` keeps those runs and runs only the missing ones.

Needs the `claude` CLI signed in (`claude auth login`) and the skill built (`npm run skill -w @unframed/cli`). Runs count against that account's usage: about $0.10–0.30 each with Sonnet.

## How it works

- **Tasks** ([tasks.mjs](tasks.mjs)): 10, in React, Vue and plain HTML. They are requests written the way a developer would ask, without attribute or event names. Each lists the components the result must use.
- **Setups:** `baseline` (nothing), `skill` (the agent skill in `.claude/skills`), `mcp` (the server from `dist/`), `skill+mcp`.
- **Isolation:** each run is a fresh project outside this repository, with the published packages (`rc` tag) installed once in the system temp folder. Only project settings load, no other MCP servers, no Bash or web access: the agent reads files, writes files, and uses the skill or server when its setup has them.
- **Grading** ([grade.mjs](grade.mjs)): a run passes when the file exists, uses every required component, has no `validate_usage` errors and, for React, type-checks with `tsc` against the published `@unframed/react` types. The validator is the server's own code, so it favours setups that can call it; `tsc` is the independent judge. HTML and Vue tasks have no type checker, so they show what the validator adds.
- **Results** go to `results/<date>.json` (not committed): each run's checks, problems, type errors, tool calls, cost, turns and time. The run folders stay in the system temp folder for reading the code.

## First run: 2026-11-20

Unframed 1.0.0-rc.3, Sonnet, 6 tasks (4 React, 1 Vue, 1 HTML) × 4 setups × 1 run.

| Setup | Passed | Turns | Cost | Time | File searches |
|---|---|---|---|---|---|
| baseline | 3/6 | 21.0 | $0.162 | 33 s | 113 |
| skill | 5/6 | 11.5 | $0.148 | 20 s | 43 |
| mcp | 5/6 | 15.7 | $0.120 | 24 s | 38 |
| skill+mcp | 4/6 | 12.2 | $0.142 | 17 s | 14 |

- Five of the six failures were library types, not agents: `TableRow` (`Record<string, unknown>`) rejects an `interface Order` (all 4 setups), and `autocomplete` rejects `"nickname"`, missing from TypeScript's `AutoFill` (2 setups).
- The real failure: without help, the agent wrote the HTML sign-up page with native `<input>` and `<button>`, ignoring Unframed.
- `validate_usage` found no errors in any run: in React, the published types already guide the agent. With the skill and the server, it needed about half the turns and time, and far fewer searches through `node_modules`.
- One run per cell is too few to rank the setups; the turns and cost trend held across tasks.

## Harder tasks: 2026-11-20

Four plain HTML and Vue tasks (tabs, radio groups, a dialog that refuses to close, a checkout form, a sortable table with an empty state), baseline and skill+mcp, 1 run each. Both setups passed all four; with help the agent used half the turns (11.3 vs 23.8) and time (18 s vs 45 s), at $0.12 instead of $0.22.

Three runs first failed on correct Vue code: false positives in `validate_usage` (a bound `:sort-direction="dir"` read as text, and `v-model` written out). The validator was fixed and the runs regraded with `regrade.mjs`.

## After the type fixes: 2026-11-22

Unframed 1.0.0-rc.4, with `TableRow` and `autocomplete` widened. The same 6 tasks × 4 setups × 1 run as the first run.

| Setup | Passed | Turns | Cost | Time | File searches |
|---|---|---|---|---|---|
| baseline | 4/6 | 17.0 | $0.144 | 27 s | 92 |
| skill | 6/6 | 10.5 | $0.143 | 20 s | 39 |
| mcp | 5/6 | 15.7 | $0.128 | 29 s | 39 |
| skill+mcp | 6/6 | 12.2 | $0.131 | 22 s | 12 |

- The library's types no longer fail correct code: react-settings passed in all 4 setups (2 before), react-orders in 2 (0 before).
- With mcp, react-orders failed on TypeScript's widening: the agent declared `const columns = [...]` without a type, so `align: 'end'` became `string`. The table docs now show `TableColumn<Invoice>[]` and explain why.
- Without help, the agent twice gave up after searching `node_modules` and wrote no file (react-orders, vue-filters). The sign-up page that used native inputs on rc.3 used Unframed this time.

## Framework imports in the server: 2026-11-22

On 1.0.0-rc.5 (same 6 tasks × 4 setups), the results matched rc.4 (baseline 4/6, skill 6/6, mcp 5/6, skill+mcp 6/6), and react-orders passed in every setup. The mcp failure was new: the agent imported `UfButton` from `@unframed/react/button`, a path that doesn't exist. The server only gave the core import (`@unframed/core/button`) and HTML examples, and the agent applied the same pattern to the React package. The skill has a framework guide, so the skill setups didn't hit this.

The server now gives the React, Vue and Angular imports in `list_components` and `get_component`, has a `get_framework_guide` tool, and `validate_usage` flags imports that don't exist. The mcp setup, run again on the same tasks:

| mcp setup | Passed | Turns | Cost | Time | File searches |
|---|---|---|---|---|---|
| before | 5/6 | 16.0 | $0.119 | 24 s | 44 |
| after | 6/6 | 11.7 | $0.110 | 18 s | 11 |

Every run called `get_framework_guide` once, and the agent searched `node_modules` a quarter as often.

## Full run: 2026-12-03

Unframed 1.0.0-rc.7, Sonnet, all 10 tasks (4 React, 3 Vue, 3 HTML) × 4 setups × 3 runs: 120 runs, $15.36 in all.

| Setup | Passed | Turns | Cost | Time | File searches |
|---|---|---|---|---|---|
| baseline | 18/30 (60%) | 17.2 | $0.134 | 35 s | 14.9 |
| skill | 30/30 | 10.9 | $0.145 | 22 s | 6.7 |
| mcp | 30/30 | 11.2 | $0.107 | 19 s | 1.4 |
| skill+mcp | 30/30 | 11.4 | $0.126 | 19 s | 2.1 |

- **With any help, every run passed (90/90); without, 60%.** On the HTML and Vue tasks, where no type checker helps, 12/18 without help against 18/18 in every helped setup.
- **How the baseline failed:** 5 times it searched `node_modules` and wrote no file; 3 times it imported components that don't exist (`import { Button, Menu } from '@unframed/react'`), caught by both `tsc` and `validate_usage`; 4 times it left out Unframed or a required component.
- **The MCP server is the cheapest setup:** $0.107 a run, 20% less than the baseline and 26% less than the skill, with a tenth of the baseline's file searches (1.4 against 14.9). With help, the agent needed about two thirds of the turns and half the time.
- The agent called `validate_usage` in 59 of 60 runs that had the server.
- One skill run first failed on correct HTML: `validate_usage` didn't know HTML's own handler attributes (`onclick="…"`). Fixed, and the runs regraded.
- The first attempt stopped at the account's usage limit after 45 runs. The runner now stops at the first such error and resumes; the 5 runs of repeat 2 that finished right before the limit were discarded, in case the limit cut them short.
