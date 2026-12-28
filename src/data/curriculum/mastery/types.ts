/**
 * Additive mastery expansion layer merged seamlessly onto every topic in
 * `src/data/curriculum/index.ts`. Keeps all existing verified notes and
 * slide references untouched while expanding thin topics into complete,
 * exam-ready university textbook chapters with full explanations, exam
 * recognition clues, harder worked examples, and extended practice.
 */
export interface TopicMasterySupplement {
  /** Extra estimated study minutes added to the topic total */
  addedMinutes: number;
  /** Seamlessly appended Markdown sections (theory, clues table, hard examples, extra practice, checklist) */
  masteryMarkdown: string;
  /** Additional high-yield objectives */
  extraObjectives?: string[];
  /** Additional key formulas/relations */
  extraEquations?: Array<{ label: string; expression: string }>;
  /** Additional exam-scoring tips */
  extraExamTips?: string[];
}
