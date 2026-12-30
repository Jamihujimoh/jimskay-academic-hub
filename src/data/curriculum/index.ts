import { ALIGNMENT_ENG_GEN } from './alignment/part_eng_gen';
import { ALIGNMENT_MATH, type AlignmentEntry } from './alignment/part_stem_math';
import { ALIGNMENT_SCI } from './alignment/part_stem_sci';
import { BIO101_CURRICULUM } from './bio101';
import { CEE101_CURRICULUM } from './cee101';
import { CHM101_CURRICULUM } from './chm101';
import { BIO101_DEEP_PART1 } from './deep/bio101_part1';
import { BIO101_DEEP_PART2 } from './deep/bio101_part2';
import { BIO101_DEEP_PART3 } from './deep/bio101_part3';
import { CHM101_DEEP_PART1 } from './deep/chm101_part1';
import { CHM101_DEEP_PART2 } from './deep/chm101_part2';
import { CHM101_DEEP_PART3 } from './deep/chm101_part3';
import { GET101_DEEP_PART1 } from './deep/get101_part1';
import { GET101_DEEP_PART2 } from './deep/get101_part2';
import { GST111_DEEP_PART1 } from './deep/gst111_part1';
import { GST111_DEEP_PART2 } from './deep/gst111_part2';
import { GST111_DEEP_PART3 } from './deep/gst111_part3';
import { LIB001_DEEP_PART1 } from './deep/lib001_part1';
import { LIB001_DEEP_PART2 } from './deep/lib001_part2';
import { MEE101_DEEP_PART1 } from './deep/mee101_part1';
import { MEE101_DEEP_PART2 } from './deep/mee101_part2';
import { MTH101_DEEP_PART1, type DeepTopicNote } from './deep/mth101_part1';
import { MTH101_DEEP_PART2 } from './deep/mth101_part2';
import { MTH101_DEEP_PART3 } from './deep/mth101_part3';
import { MTH101_DEEP_PART4 } from './deep/mth101_part4';
import { MTH103_DEEP_PART1 } from './deep/mth103_part1';
import { MTH103_DEEP_PART2 } from './deep/mth103_part2';
import { MTH103_DEEP_PART3 } from './deep/mth103_part3';
import { PHY101_DEEP_PART1 } from './deep/phy101_part1';
import { PHY101_DEEP_PART2 } from './deep/phy101_part2';
import { PHY101_DEEP_PART3 } from './deep/phy101_part3';
import { PHY103_DEEP_PART1 } from './deep/phy103_part1';
import { PHY103_DEEP_PART2 } from './deep/phy103_part2';
import { PHY103_DEEP_PART3 } from './deep/phy103_part3';
import { BIO101_DERIVATIONS_A } from './derivations/bio101_a';
import { BIO101_DERIVATIONS_B } from './derivations/bio101_b';
import { CHM101_DERIVATIONS_A } from './derivations/chm101_a';
import { CHM101_DERIVATIONS_B } from './derivations/chm101_b';
import { GET101_DERIVATIONS } from './derivations/get101';
import { GST111_DERIVATIONS } from './derivations/gst111';
import { LIB001_DERIVATIONS } from './derivations/lib001';
import { MEE101_DERIVATIONS } from './derivations/mee101';
import { MTH101_DERIVATIONS_A } from './derivations/mth101_a';
import { MTH101_DERIVATIONS_B } from './derivations/mth101_b';
import { MTH103_DERIVATIONS_A } from './derivations/mth103_a';
import { MTH103_DERIVATIONS_B } from './derivations/mth103_b';
import { PHY101_DERIVATIONS_A } from './derivations/phy101_a';
import { PHY101_DERIVATIONS_B } from './derivations/phy101_b';
import { PHY103_DERIVATIONS_A } from './derivations/phy103_a';
import { PHY103_DERIVATIONS_B } from './derivations/phy103_b';
import { CHM101_EXAMPLES_A } from './examples/chm101_ex_a';
import { CHM101_EXAMPLES_B } from './examples/chm101_ex_b';
import { MTH101_EXAMPLES_A } from './examples/mth101_ex_a';
import { MTH101_EXAMPLES_B } from './examples/mth101_ex_b';
import { MTH103_EXAMPLES_A } from './examples/mth103_ex_a';
import { MTH103_EXAMPLES_B } from './examples/mth103_ex_b';
import { PHY101_EXAMPLES_A } from './examples/phy101_ex_a';
import { PHY101_EXAMPLES_B } from './examples/phy101_ex_b';
import { PHY103_EXAMPLES_A } from './examples/phy103_ex_a';
import { PHY103_EXAMPLES_B } from './examples/phy103_ex_b';
import { GET101_CURRICULUM } from './get101';
import { GST111_CURRICULUM } from './gst111';
import { LIB001_CURRICULUM } from './lib001';
import { BIO101_MASTERY_A } from './mastery/bio101_a';
import { BIO101_MASTERY_B } from './mastery/bio101_b';
import { CHM101_MASTERY } from './mastery/chm101';
import { GET101_MASTERY_A } from './mastery/get101_a';
import { GET101_MASTERY_B } from './mastery/get101_b';
import { LIB001_MASTERY_A } from './mastery/lib001_a';
import { LIB001_MASTERY_B } from './mastery/lib001_b';
import { MEE101_MASTERY } from './mastery/mee101';
import { MTH101_MASTERY_A } from './mastery/mth101_a';
import { MTH101_MASTERY_B } from './mastery/mth101_b';
import { MTH103_MASTERY_A } from './mastery/mth103_a';
import { MTH103_MASTERY_B } from './mastery/mth103_b';
import { PHY101_MASTERY_A } from './mastery/phy101_a';
import { PHY101_MASTERY_B } from './mastery/phy101_b';
import { PHY103_MASTERY_A } from './mastery/phy103_a';
import { PHY103_MASTERY_B } from './mastery/phy103_b';
import type { TopicMasterySupplement } from './mastery/types';
import { MEE101_CURRICULUM } from './mee101';
import { MTH101_CURRICULUM } from './mth101';
import { MTH103_CURRICULUM } from './mth103';
import { PHY101_CURRICULUM } from './phy101';
import { PHY103_CURRICULUM } from './phy103';
import type { CourseCurriculum, CurriculumTopic } from './types';

export * from './types';

const DEEP_NOTES_MAP: Record<string, DeepTopicNote> = {
  ...MEE101_DEEP_PART1,
  ...MEE101_DEEP_PART2,
  ...MTH101_DEEP_PART1,
  ...MTH101_DEEP_PART2,
  ...MTH101_DEEP_PART3,
  ...MTH101_DEEP_PART4,
  ...MTH103_DEEP_PART1,
  ...MTH103_DEEP_PART2,
  ...MTH103_DEEP_PART3,
  ...CHM101_DEEP_PART1,
  ...CHM101_DEEP_PART2,
  ...CHM101_DEEP_PART3,
  ...PHY101_DEEP_PART1,
  ...PHY101_DEEP_PART2,
  ...PHY101_DEEP_PART3,
  ...PHY103_DEEP_PART1,
  ...PHY103_DEEP_PART2,
  ...PHY103_DEEP_PART3,
  ...GET101_DEEP_PART1,
  ...GET101_DEEP_PART2,
  ...GST111_DEEP_PART1,
  ...GST111_DEEP_PART2,
  ...GST111_DEEP_PART3,
  ...BIO101_DEEP_PART1,
  ...BIO101_DEEP_PART2,
  ...BIO101_DEEP_PART3,
  ...LIB001_DEEP_PART1,
  ...LIB001_DEEP_PART2,
};

const MASTERY_MAP: Record<string, TopicMasterySupplement> = {
  ...MTH101_MASTERY_A,
  ...MTH101_MASTERY_B,
  ...MTH103_MASTERY_A,
  ...MTH103_MASTERY_B,
  ...PHY101_MASTERY_A,
  ...PHY101_MASTERY_B,
  ...PHY103_MASTERY_A,
  ...PHY103_MASTERY_B,
  ...CHM101_MASTERY,
  ...BIO101_MASTERY_A,
  ...BIO101_MASTERY_B,
  ...MEE101_MASTERY,
  ...GET101_MASTERY_A,
  ...GET101_MASTERY_B,
  ...LIB001_MASTERY_A,
  ...LIB001_MASTERY_B,
};

const EXAMPLES_MAP: Record<string, string> = {
  ...MTH101_EXAMPLES_A,
  ...MTH101_EXAMPLES_B,
  ...MTH103_EXAMPLES_A,
  ...MTH103_EXAMPLES_B,
  ...PHY101_EXAMPLES_A,
  ...PHY101_EXAMPLES_B,
  ...PHY103_EXAMPLES_A,
  ...PHY103_EXAMPLES_B,
  ...CHM101_EXAMPLES_A,
  ...CHM101_EXAMPLES_B,
};

const ALIGNMENT_MAP: Record<string, AlignmentEntry> = {
  ...ALIGNMENT_MATH,
  ...ALIGNMENT_SCI,
  ...ALIGNMENT_ENG_GEN,
};

const DERIVATIONS_MAP: Record<string, string> = {
  ...MTH101_DERIVATIONS_A,
  ...MTH101_DERIVATIONS_B,
  ...MTH103_DERIVATIONS_A,
  ...MTH103_DERIVATIONS_B,
  ...PHY101_DERIVATIONS_A,
  ...PHY101_DERIVATIONS_B,
  ...PHY103_DERIVATIONS_A,
  ...PHY103_DERIVATIONS_B,
  ...CHM101_DERIVATIONS_A,
  ...CHM101_DERIVATIONS_B,
  ...BIO101_DERIVATIONS_A,
  ...BIO101_DERIVATIONS_B,
  ...GST111_DERIVATIONS,
  ...GET101_DERIVATIONS,
  ...MEE101_DERIVATIONS,
  ...LIB001_DERIVATIONS,
};

function mergeDeepNotes(curriculum: CourseCurriculum): CourseCurriculum {
  return {
    ...curriculum,
    topics: curriculum.topics.map((topic) => {
      const deep = DEEP_NOTES_MAP[topic.id];
      const mastery = MASTERY_MAP[topic.id];
      const extraExamples = EXAMPLES_MAP[topic.id];
      const baseMerged = deep
        ? {
            ...topic,
            estimatedMinutes: deep.estimatedMinutes,
            objectives: deep.objectives,
            fullNoteMarkdown: deep.fullNoteMarkdown,
            keyEquations: deep.keyEquations,
            examTips: deep.examTips,
          }
        : topic;
      const withMastery = !mastery
        ? baseMerged
        : {
            ...baseMerged,
            estimatedMinutes: baseMerged.estimatedMinutes + mastery.addedMinutes,
            objectives: mastery.extraObjectives
              ? [...baseMerged.objectives, ...mastery.extraObjectives]
              : baseMerged.objectives,
            fullNoteMarkdown: `${baseMerged.fullNoteMarkdown.trimEnd()}\n${mastery.masteryMarkdown}`,
            keyEquations: mastery.extraEquations
              ? [...baseMerged.keyEquations, ...mastery.extraEquations]
              : baseMerged.keyEquations,
            examTips: mastery.extraExamTips
              ? [...baseMerged.examTips, ...mastery.extraExamTips]
              : baseMerged.examTips,
          };
      const withExamples = !extraExamples
        ? withMastery
        : {
            ...withMastery,
            estimatedMinutes: withMastery.estimatedMinutes + 15,
            fullNoteMarkdown: `${withMastery.fullNoteMarkdown.trimEnd()}\n${extraExamples}`,
          };
      const alignment = ALIGNMENT_MAP[topic.id];
      const withAlignment = !alignment
        ? withExamples
        : {
            ...withExamples,
            fullNoteMarkdown: `${withExamples.fullNoteMarkdown.trimEnd()}\n${alignment.markdown}`,
            keyEquations: alignment.extraEquations
              ? [...withExamples.keyEquations, ...alignment.extraEquations]
              : withExamples.keyEquations,
            examTips: alignment.extraExamTips
              ? [...withExamples.examTips, ...alignment.extraExamTips]
              : withExamples.examTips,
          };
      const derivation = DERIVATIONS_MAP[topic.id];
      if (!derivation) return withAlignment;
      return {
        ...withAlignment,
        estimatedMinutes: withAlignment.estimatedMinutes + 15,
        fullNoteMarkdown: `${withAlignment.fullNoteMarkdown.trimEnd()}\n${derivation}`,
      };
    }),
  };
}

export const ALL_CURRICULA: CourseCurriculum[] = [
  CEE101_CURRICULUM,
  MEE101_CURRICULUM,
  MTH101_CURRICULUM,
  MTH103_CURRICULUM,
  CHM101_CURRICULUM,
  PHY101_CURRICULUM,
  PHY103_CURRICULUM,
  GET101_CURRICULUM,
  GST111_CURRICULUM,
  BIO101_CURRICULUM,
  LIB001_CURRICULUM,
].map(mergeDeepNotes);

const BY_COURSE_ID = new Map<string, CourseCurriculum>(
  ALL_CURRICULA.map((c) => [c.courseId, c])
);

const BY_COURSE_CODE = new Map<string, CourseCurriculum>(
  ALL_CURRICULA.map((c) => [c.courseCode.replace(/\s+/g, '').toUpperCase(), c])
);

export function getCurriculumForCourse(courseIdOrCode: string): CourseCurriculum | null {
  if (!courseIdOrCode) return null;
  return (
    BY_COURSE_ID.get(courseIdOrCode) ||
    BY_COURSE_CODE.get(courseIdOrCode.replace(/\s+/g, '').toUpperCase()) ||
    null
  );
}

export function getAllCurriculumTopics(): CurriculumTopic[] {
  return ALL_CURRICULA.flatMap((c) => c.topics);
}

export function getCurriculumStats(course?: CourseCurriculum | null) {
  const topics = course ? course.topics : getAllCurriculumTopics();
  return {
    total: topics.length,
    withSlidesComplete: topics.filter((t) => t.coverageStatus === 'slides_complete').length,
    withSlidesExpanded: topics.filter((t) => t.coverageStatus === 'slides_partial_expanded').length,
    fullNotesGenerated: topics.filter((t) => t.coverageStatus === 'full_note_generated').length,
    mappedSlideRefs: topics.reduce((acc, t) => acc + t.slideRefs.length, 0),
  };
}
