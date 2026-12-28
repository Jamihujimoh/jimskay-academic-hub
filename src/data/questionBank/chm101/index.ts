import type { Question } from '../../../types/academic';
import { createRng, type QuestionBuilderCtx } from './helpers';
import { generatePart1Foundations } from './part1_foundations';
import { generatePart2StoichStates } from './part2_stoich_states';
import { generatePart3EquilibRedox } from './part3_equilib_redox';
import { generatePart4ElectroOrgLab } from './part4_electro_org_lab';

let cachedBank: Question[] | null = null;

/**
 * Lazily builds and memoizes the 5,000-question CHM 101 advanced bank
 * (250 unique questions per topic across all 20 OAU CHM 101 topics).
 */
export function getChm101QuestionBank(): Question[] {
  if (cachedBank) return cachedBank;

  const rng = createRng(20260101);
  const seenStems = new Set<string>();
  let seq = 1;
  const nextId = () => `chm101-qb-${String(seq++).padStart(4, '0')}`;

  const makeCtx = (topicId: string, topicTitle: string): QuestionBuilderCtx => ({
    topicId,
    topicTitle,
    rng,
    nextId,
    seenStems,
  });

  const bank = [
    ...generatePart1Foundations(makeCtx),
    ...generatePart2StoichStates(makeCtx),
    ...generatePart3EquilibRedox(makeCtx),
    ...generatePart4ElectroOrgLab(makeCtx),
  ];

  cachedBank = bank;
  return bank;
}

export const CHM101_BANK_SIZE = 5000;
