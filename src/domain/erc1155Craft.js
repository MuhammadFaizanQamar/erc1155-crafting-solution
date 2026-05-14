import { RECIPE_OUTPUT_BY_KEY, recipeKey } from "../data/recipeBook.js";

export function cloneBalances(b) {
  return { ...b };
}

export function getCraftOutputId(tokenA, tokenB) {
  const k = recipeKey(tokenA, tokenB);
  return RECIPE_OUTPUT_BY_KEY[k];
}

export function applyCraftInPlace(inv, tokenA, tokenB) {
  const out = getCraftOutputId(tokenA, tokenB);
  if (out == null) return false;
  const sa = String(tokenA);
  const sb = String(tokenB);
  if ((inv[sa] ?? 0) < 1) return false;
  if ((inv[sb] ?? 0) < 1) return false;
  inv[sa] = (inv[sa] ?? 0) - 1;
  inv[sb] = (inv[sb] ?? 0) - 1;
  inv[String(out)] = (inv[String(out)] ?? 0) + 1;
  return true;
}