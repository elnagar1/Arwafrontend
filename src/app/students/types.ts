export interface Student {
  name: string;
  phone: string;
  parent_phone: string;
  grade: string;
  on_leaderboard: boolean;
}

export interface Question {
  id: number;
  video_id: number | null;
  text: string;
  text_en?: string | null;
  options: string[];
  options_en?: string[] | null;
  /** The right option and the explanation only arrive once the question has been answered. */
  correct?: number;
  explanation?: string | null;
  explanation_en?: string | null;
}

export type Answer = number | null;
export type AttemptType = 'quiz' | 'exam' | 'mistakes';

export interface AttemptResult {
  id: string;
  type: AttemptType;
  title: string | null;
  title_en: string | null;
  /** Null while the teacher keeps the result hidden. */
  score: number | null;
  total: number;
  submitted_at: string;
  /** Null when there is no pass mark. */
  passed: boolean | null;
  results_hidden: boolean;
}

export interface Attempt extends Omit<AttemptResult, 'submitted_at'> {
  video_id: number | null;
  exam_id: number | null;
  submitted_at: string | null;
  can_retry: boolean;
  /** Null when there is no time limit. */
  seconds_left: number | null;
  questions: Question[];
  answers: Answer[];
}

export interface Exam {
  id: number;
  course_id: number;
  title: string;
  title_en?: string | null;
  duration_minutes: number;
  question_count: number;
  is_published: boolean;
  /** Null is unlimited. */
  max_attempts?: number | null;
  /** Egypt time, whatever the zone in the text says. */
  available_from?: string | null;
  available_until?: string | null;
  pass_percent?: number | null;
  show_results: boolean;
  course: { id: number; title: string; title_en?: string | null; grade?: string | null; questions_count: number };
}

/** An exam as students see it. */
export interface OpenExam extends Exam {
  blocked: 'not_open' | 'closed' | 'login_required' | 'no_attempts_left' | null;
  /** Started and still running, so it can be continued. */
  unfinished: boolean;
  attempts_left: number | null;
}

export type HomeworkStatus = 'done' | 'late' | 'missing' | 'pending' | 'no_account';
export type AttendanceStatus = 'present' | 'late' | 'absent';

export interface Progress {
  /** Ids of the completed lessons. */
  completed: number[];
  courses: { id: number; title: string; title_en: string | null; lessons: number; done: number }[];
  attempts: AttemptResult[];
  /** Weakest first. */
  topics: { id: number; course_id: number; title: string; title_en: string | null; right: number; total: number }[];
  mistakes_count: number;
  mistakes: (Question & { answer: Answer })[];
  // The rest needs an account.
  points?: number;
  streak?: number;
  badges?: Record<string, boolean>;
  homework?: { id: number; title: string; video_id: number | null; exam_id: number | null; due_date: string; status: HomeworkStatus }[];
  attendance?: { date: string; status: AttendanceStatus }[];
}

/** Below this share of right answers, a lesson needs another look. */
export const WEAK_BELOW = 0.6;
