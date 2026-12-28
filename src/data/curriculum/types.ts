export type TopicSlideKind = 'pdf' | 'image_note';

export interface TopicSlideRef {
  filePath: string;
  label: string;
  kind: TopicSlideKind;
  sourceFolder: string;
  isCrossFiled?: boolean;
  summary: string;
}

export type CurriculumCoverageStatus =
  | 'slides_complete'
  | 'slides_partial_expanded'
  | 'full_note_generated';

export interface TopicEquation {
  label: string;
  expression: string;
  note?: string;
}

export interface CurriculumTopic {
  id: string;
  courseId: string;
  courseCode: string;
  orderIndex: number;
  title: string;
  coverageStatus: CurriculumCoverageStatus;
  coverageNote: string;
  estimatedMinutes: number;
  slideRefs: TopicSlideRef[];
  objectives: string[];
  fullNoteMarkdown: string;
  keyEquations: TopicEquation[];
  examTips: string[];
}

export interface CourseCurriculum {
  courseId: string;
  courseCode: string;
  title: string;
  provisionalNote: string;
  topics: CurriculumTopic[];
}
