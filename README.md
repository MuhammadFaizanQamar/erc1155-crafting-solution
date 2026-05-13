# ERC-1155 crafting take-home (Node.js)

## Task

Fix the starter modules under `src/data`, `src/domain`, and `src/bench.js` until `submit` passes the closed validator.

## Setup

```bash
rm -rf node_modules package-lock.json
npm install
```

Bench state: **`.erc1155-bench-state.json`** (gitignored). Delete it for a clean slate.

## One process (default)

Start the bench **once** and type commands at the prompt:

```bash
npm start
# or: node src/index.js
```

You will see `bench>`. Example session:

```
bench> reset
bench> pair 1 2
bench> craft
bench> craft
bench> submit
bench> exit
```

Commands: `help`, `status`, `pair <a> <b>`, `craft`, `reset`, `submit`, `exit` / `quit`.

## Optional: non-interactive batch (same process)

```bash
node src/index.js run reset pair 1 2 craft craft submit
```

## Submission contract

Use **`submitCraftingSession`** from `src/lib/submission.js` only. Payload: `initialBalances`, `craftOperations`, `finalBalances` (see validator docs).

## Deliverables

Your patched `.js` files plus a short verification note.
