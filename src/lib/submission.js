/**
 * Submission surface for the closed validator. Do not re-implement crafting rules here.
 */
import {
  QUEST_MAX_SCORE,
  aggregateScore,
  evaluateQuest,
  getEngineMeta,
  totalAssessmentMax,
} from "web3-runtime-engine";
import { z } from "zod";

export { aggregateScore, totalAssessmentMax };

const tokenIdKey = z.string().regex(/^\d+$/, "token id keys must be decimal digit strings");

const balancesSchema = z.record(tokenIdKey, z.number().int().nonnegative());

const craftOpSchema = z.object({
  tokenA: z.number().finite(),
  tokenB: z.number().finite(),
});

export const craftingPayloadSchema = z.object({
  initialBalances: balancesSchema,
  craftOperations: z.array(craftOpSchema),
  finalBalances: balancesSchema,
});

const questMax = QUEST_MAX_SCORE["erc1155-crafting"];

function validationFailure(feedback) {
  return {
    questId: /** @type {const} */ ("erc1155-crafting"),
    passed: false,
    score: 0,
    maxScore: questMax,
    feedback,
  };
}

export function submitCraftingSession(payload) {
  const parsed = craftingPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    const feedback = parsed.error.issues.map((e) => {
      const path = e.path.length ? e.path.join(".") : "(root)";
      return `${path}: ${e.message}`;
    });
    return validationFailure(feedback);
  }
  return evaluateQuest("erc1155-crafting", parsed.data);
}

export function scoringBuildInfo() {
  const m = getEngineMeta();
  return {
    label: "ERC-1155 crafting validator",
    channel: "stable",
    engineVersion: m.version,
  };
}
