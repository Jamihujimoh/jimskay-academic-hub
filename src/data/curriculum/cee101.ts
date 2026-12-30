import type { CourseCurriculum, TopicSlideRef } from './types';
import { CEE101_TOPICS_PART1 } from './cee101_part1';
import { CEE101_TOPICS_PART2 } from './cee101_part2';

const CEE101_PDF: TopicSlideRef = {
  filePath: '/uploads/CEE101/CEE101.pdf',
  label: 'CEE 101 Lecture Notes & Slides',
  kind: 'pdf',
  sourceFolder: 'CEE101',
  summary: 'Uploaded official CEE 101 Introduction to Civil Engineering lecture PDF.',
};

export const CEE101_CURRICULUM: CourseCurriculum = {
  courseId: 'cee-101',
  courseCode: 'CEE 101',
  title: 'Introduction to Civil Engineering',
  provisionalNote:
    'Complete 11-topic OAU 100-level CEE 101 curriculum paired with the uploaded CEE 101 lecture PDF, covering every syllabus sub-topic in depth and the 6 major exam focus areas: history & development, branches & specialisations, roles in government/industry/academia, allied professionals, career opportunities, and Nigerian/international regulatory bodies.',
  topics: [...CEE101_TOPICS_PART1, ...CEE101_TOPICS_PART2].map((topic) => ({
    ...topic,
    coverageStatus: 'slides_partial_expanded',
    coverageNote: 'Mapped from uploaded CEE 101 lecture PDF — expanded into a comprehensive standalone textbook note.',
    slideRefs: [CEE101_PDF, ...(topic.slideRefs || [])],
  })),
};
