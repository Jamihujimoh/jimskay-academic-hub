import type { Question } from '../../types/academic';
import { getBio101QuestionBank } from './bio101';
import { getCee101QuestionBank } from './cee101';
import { getChm101QuestionBank } from './chm101';
import { getGet101QuestionBank } from './get101';
import { getGst111QuestionBank } from './gst111';
import { getLib001QuestionBank } from './lib001';
import { getMee101QuestionBank } from './mee101';
import { getMth101QuestionBank } from './mth101';
import { getMth103QuestionBank } from './mth103';
import { getPhy101QuestionBank } from './phy101';
import { getPhy103QuestionBank } from './phy103';

export const BANK_COURSE_IDS = [
  'cee-101',
  'mee-101',
  'mth-101',
  'mth-103',
  'chm-101',
  'phy-101',
  'phy-103',
  'get-101',
  'bio-101',
  'lib-001',
  'gst-111',
] as const;

export const QUESTIONS_PER_COURSE = 5000;
export const TOTAL_BANK_QUESTIONS = BANK_COURSE_IDS.length * QUESTIONS_PER_COURSE; // 55,000

const LOADERS: Record<string, () => Question[]> = {
  'cee-101': getCee101QuestionBank,
  'mee-101': getMee101QuestionBank,
  'mth-101': getMth101QuestionBank,
  'mth-103': getMth103QuestionBank,
  'chm-101': getChm101QuestionBank,
  'phy-101': getPhy101QuestionBank,
  'phy-103': getPhy103QuestionBank,
  'get-101': getGet101QuestionBank,
  'bio-101': getBio101QuestionBank,
  'lib-001': getLib001QuestionBank,
  'gst-111': getGst111QuestionBank,
};

let allCached: Question[] | null = null;

/** Lazily returns 5,000 unique questions for a specific course, or all 55,000 across 11 courses */
export function getQuestionBankForCourse(courseId?: string): Question[] {
  if (courseId) {
    const loader = LOADERS[courseId];
    return loader ? loader() : [];
  }
  if (!allCached) {
    allCached = BANK_COURSE_IDS.flatMap((cid) => LOADERS[cid]());
  }
  return allCached;
}
