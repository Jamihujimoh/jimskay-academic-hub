import { Timestamp } from 'firebase/firestore';

export type UserRole = 'student' | 'lecturer' | 'admin';
export type Semester = 'Harmattan' | 'Rain';
export type CourseSemester = 'Harmattan' | 'Rain' | 'Both';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type QuestionType = 'mcq_single' | 'mcq_multi' | 'numerical' | 'true_false' | 'short_answer';
export type ContentStatus = 'draft' | 'pending_review' | 'approved' | 'published' | 'rejected' | 'archived';
export type SourceClassification = 'original' | 'lecturer_provided' | 'past_examination';
export type MaterialType = 'pdf' | 'slides' | 'notes' | 'image' | 'video' | 'link';
export type MaterialVerificationStatus = 'draft' | 'pending_review' | 'verified' | 'archived';
export type PastPaperStatus = 'verified' | 'unverified' | 'scanned_partial' | 'awaiting_upload';

export interface PlatformSettings {
  platformName: string;
  tagline?: string;
  defaultInstitution: string;
  defaultSession: string;
  defaultSemester: Semester;
  defaultTargetQuestions?: number;
  allowStudentDiscussions?: boolean;
  seeded?: boolean;
  updatedAt?: Timestamp | string;
  updatedBy?: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  photoURL?: string;
  role: UserRole;
  institution?: string;
  college?: string;
  faculty?: string;
  department?: string;
  level?: string;
  semester?: Semester;
  session?: string;
  registeredCourses?: string[];
  onboardingCompleted: boolean;
  consentAccepted?: boolean;
  weeklyStudyGoalMinutes?: number;
  studyTimeMinutes?: number;
  streakDays?: number;
  lastStudyDate?: string;
  notificationsEnabled?: boolean;
  themePreference?: 'light' | 'dark' | 'system';
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  institution: string;
  faculty?: string;
  department?: string;
  level: string;
  semester: CourseSemester;
  units?: number;
  description?: string;
  verificationStatus?: 'proposed' | 'verified' | 'draft';
  targetQuestionCount?: number;
  syllabusVersion?: string;
  coverImage?: string;
  learningObjectives?: string[];
  outlineTopics?: string[];
  assignedLecturerId?: string;
  status: 'published' | 'draft' | 'archived';
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface WorkedExample {
  problem: string;
  solution: string;
}

export interface FormulaItem {
  label: string;
  expression: string;
  meaning: string;
}

export interface Topic {
  id: string;
  courseId: string;
  orderIndex: number;
  title: string;
  subtopic?: string;
  introduction?: string;
  objectives?: string[];
  prerequisites?: string;
  notes?: string;
  keyDefinitions?: string[];
  formulas?: FormulaItem[];
  workedExamples?: WorkedExample[];
  applications?: string;
  commonMistakes?: string[];
  summary?: string;
  quickRevision?: string;
  estimatedMinutes?: number;
  status: 'draft' | 'pending_review' | 'approved' | 'published' | 'archived';
  verificationNote?: string;
  authorId: string;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface Material {
  id: string;
  courseId: string;
  topicId?: string;
  title: string;
  description?: string;
  materialType: MaterialType;
  filePath: string;
  originalFileName?: string;
  mimeType?: string;
  fileSizeBytes?: number;
  pageCount?: number;
  downloadable?: boolean;
  offlineEligible?: boolean;
  verificationStatus: MaterialVerificationStatus;
  uploadedBy: string;
  uploadedByName?: string;
  copyrightNote?: string;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface Question {
  id: string;
  courseId: string;
  topicId?: string;
  topicTitle: string;
  subtopic?: string;
  difficulty: Difficulty;
  questionType: QuestionType;
  stem: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  workedSolution?: string;
  formula?: string;
  marks?: number;
  estimatedSeconds?: number;
  sourceClassification: SourceClassification;
  sourceReference?: string;
  sourceYear?: string;
  authorId: string;
  status: ContentStatus;
  tags?: string[];
  version?: number;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface PastPaper {
  id: string;
  institution: string;
  faculty?: string;
  department?: string;
  level?: string;
  semester?: Semester;
  courseId: string;
  courseCode: string;
  session: string;
  examType: 'Mid-Semester' | 'Harmattan Exam' | 'Rain Exam' | 'Resit' | 'Practical' | 'Test';
  examDate?: string;
  sourceContributor?: string;
  licenseNote?: string;
  verificationStatus: PastPaperStatus;
  hasVerifiedAnswerKey: boolean;
  filePath?: string;
  answerKeyFilePath?: string;
  notes?: string;
  uploadedBy: string;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface BreakdownStat {
  topic?: string;
  difficulty?: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface ExamAttempt {
  id: string;
  userId: string;
  sessionId?: string;
  courseId: string;
  courseCode: string;
  mode: 'mock_exam' | 'custom_test' | 'topic_test';
  totalQuestions: number;
  answeredCount?: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  score?: number;
  maxScore?: number;
  percentage: number;
  durationSeconds?: number;
  timeUsedSeconds?: number;
  negativeMarking?: boolean;
  topicBreakdown?: BreakdownStat[];
  difficultyBreakdown?: BreakdownStat[];
  status: 'submitted';
  createdAt?: Timestamp | string;
}

export interface PracticeRecord {
  id: string;
  userId: string;
  courseId: string;
  questionId: string;
  topicTitle: string;
  difficulty: Difficulty;
  selectedAnswer?: string;
  isCorrect: boolean;
  bookmarked?: boolean;
  timeSpentSeconds?: number;
  createdAt?: Timestamp | string;
}

export interface UserProgress {
  id: string;
  userId: string;
  itemType: 'topic' | 'material' | 'question' | 'course';
  itemId: string;
  courseId: string;
  completed: boolean;
  bookmarked: boolean;
  lastPage?: number;
  annotation?: string;
  updatedAt?: Timestamp | string;
}

export interface Flashcard {
  id: string;
  userId: string;
  courseId: string;
  front: string;
  back: string;
  intervalDays: number;
  easeFactor?: number;
  reviewCount: number;
  nextReviewDate: string;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface PlannerEvent {
  id: string;
  userId: string;
  title: string;
  courseCode?: string;
  eventType: 'study' | 'lecture' | 'assignment' | 'exam' | 'revision' | 'institutional';
  sourceLabel: 'personal' | 'institutional';
  date: string;
  time?: string;
  completed: boolean;
  notes?: string;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  courseId?: string;
  priority: 'normal' | 'important' | 'urgent';
  authorId: string;
  authorName: string;
  createdAt?: Timestamp | string;
}

export interface DiscussionPost {
  id: string;
  courseId: string;
  title: string;
  body: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  replyCount: number;
  flagged: boolean;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface QuestionReport {
  id: string;
  questionId: string;
  courseId: string;
  reporterId: string;
  reason: 'wrong_answer' | 'typo' | 'ambiguous' | 'missing_info' | 'duplicate' | 'other';
  details?: string;
  status: 'open' | 'reviewing' | 'resolved' | 'dismissed';
  createdAt?: Timestamp | string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  actorName?: string;
  action: string;
  targetType: string;
  targetId?: string;
  summary: string;
  createdAt?: Timestamp | string;
}

export type PortalMode = 'student' | 'lecturer' | 'admin';

export type NavSection =
  | 'dashboard'
  | 'courses'
  | 'library'
  | 'practice'
  | 'exams'
  | 'past-papers'
  | 'revision'
  | 'assistant'
  | 'community'
  | 'settings'
  | 'lecturer-home'
  | 'admin-home';
