/**
 * In-memory crafting bench.
 * State persists in `.erc1155-bench-state.json`.
 */
import { applyCraftInPlace, cloneBalances } from "./domain/erc1155Craft.js";
import { submitCraftingSession } from "./lib/submission.js";
import { defaultState, loadState, saveState } from "./benchStateStore.js";

export const STARTER_INVENTORY = {
  "1": 3,
  "2": 3,
  "3": 1,
};

function read() { return loadState(); }
function write(s) { saveState(s); }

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
  const succeeded = applyCraftInPlace(next, s.tokenA, s.tokenB);
  if (!succeeded) return;
  s.inventory = next;
  s.opsLog = [...s.opsLog, { tokenA: s.tokenA, tokenB: s.tokenB }];
  write(s);
}

export function reset() {
  const starter = defaultState();
  const inv = cloneBalances(starter.inventory);
  write({
    inventory: inv,
    initialInventory: cloneBalances(inv),
    tokenA: starter.tokenA,
    tokenB: starter.tokenB,
    opsLog: [],
  });
}

export function submit() {
  const s = read();
  const initial = cloneBalances(s.initialInventory ?? s.inventory);
  return submitCraftingSession({
    initialBalances: initial,
    craftOperations: s.opsLog,
    finalBalances: s.inventory,
  });
}