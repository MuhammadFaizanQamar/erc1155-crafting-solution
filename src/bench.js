/**
 * In-memory crafting bench (same intentional bugs as the old UI starter).
 * State persists in `.erc1155-bench-state.json` so each `node src/index.js …` run shares state.
 */
import { applyCraftInPlace, cloneBalances } from "./domain/erc1155Craft.js";
import { submitCraftingSession } from "./lib/submission.js";
import { defaultState, loadState, saveState } from "./benchStateStore.js";

export const STARTER_INVENTORY = {
  "1": 3,
  "2": 3,
  "3": 1,
};

function read() {
  return loadState();
}

function write(s) {
  saveState(s);
}

/** BUG: "initial" snapshot should be t0 only; we recompute from current inventory each save (wrong). */
function initialSnapshotBug(s) {
  return cloneBalances(s.inventory);
}

export function getInventory() {
  return cloneBalances(read().inventory);
}

export function getOpsLog() {
  return [...read().opsLog];
}

export function setPair(a, b) {
  const s = read();
  s.tokenA = a;
  s.tokenB = b;
  write(s);
}

export function getPair() {
  const s = read();
  return { tokenA: s.tokenA, tokenB: s.tokenB };
}

export function craft() {
  const s = read();
  const next = cloneBalances(s.inventory);
  applyCraftInPlace(next, s.tokenA, s.tokenB);
  s.inventory = next;
  /* BUG: should only append when craft succeeded — currently logs every attempt. */
  s.opsLog = [...s.opsLog, { tokenA: s.tokenA, tokenB: s.tokenB }];
  write(s);
}

export function reset() {
  const starter = defaultState();
  write({
    inventory: cloneBalances(starter.inventory),
    tokenA: starter.tokenA,
    tokenB: starter.tokenB,
    opsLog: [],
  });
}

export function submit() {
  const s = read();
  const initial = initialSnapshotBug(s);
  return submitCraftingSession({
    initialBalances: initial,
    craftOperations: s.opsLog,
    finalBalances: s.inventory,
  });
}
