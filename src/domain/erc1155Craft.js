/**
 * ERC-1155-style balances (quantity per token id).
 * Prepared implementation is intentionally wrong — fix before production.
 */
import { RECIPE_OUTPUT_BY_KEY, recipeKey } from "../data/recipeBook.js";

export function cloneBalances(b) {
  return { ...b };
}

/** BUG: looks up with biased key; returns undefined when args reversed vs recipeKey expectation. */
export function getCraftOutputId(tokenA, tokenB) {
  const k = recipeKey(tokenA, tokenB);
  return RECIPE_OUTPUT_BY_KEY[k];
}

/**
 * BUG: only decrements the first token once; never decrements the second input.
 * BUG: mutates the passed object in-place.
 */
export function applyCraftInPlace(inv, tokenA, tokenB) {
  const out = getCraftOutputId(tokenA, tokenB);
  if (out == null) return false;
  const sa = String(tokenA);
  const sb = String(tokenB);
  if ((inv[sa] ?? 0) < 1) return false;
  if ((inv[sb] ?? 0) < 1) return false;
  inv[sa] = (inv[sa] ?? 0) - 1;
  // BUG: missing second input decrement
  inv[String(out)] = (inv[String(out)] ?? 0) + 1;
  return true;
}
