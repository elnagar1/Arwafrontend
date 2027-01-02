export interface Lesson {
  id: number;
  course_id: number;
  title: string;
  title_en?: string | null;
  description?: string | null;
  description_en?: string | null;
  section?: string | null;
  section_en?: string | null;
  /** Null when the lesson is locked. */
  youtube_url: string | null;
  notes_url?: string | null;
  quiz_url?: string | null;
  /** True when there are files, but their dates keep them closed for now. */
  attachments_closed?: boolean;
  is_locked: boolean;
  is_free: boolean;
  questions_count?: number;
}

export interface Course {
  id: number;
  title: string;
  title_en?: string | null;
  description?: string | null;
  description_en?: string | null;
  grade?: string | null;
  image_url?: string | null;
  is_published: boolean;
  videos_count?: number;
  videos?: Lesson[];
}

export interface Section {
  title: string | null;
  title_en: string | null;
  lessons: Lesson[];
}

/** School years in order; the same list as Booking::GRADES on the backend. */
export const GRADES = ['prep_1', 'prep_2', 'prep_3', 'sec_1', 'sec_2', 'sec_3', 'other'];

export const DEFAULT_COURSE_IMAGE = '/assets/curriculum_preview.jpg';

/** Groups lessons by section, keeping the order in which the sections first appear. */
export function groupBySection(lessons: Lesson[]): Section[] {
  const sections = new Map<string, Section>();
  for (const lesson of lessons) {
    const key = lesson.section?.trim() ?? '';
    const section = sections.get(key) ?? { title: key || null, title_en: null, lessons: [] };
    section.title_en ??= lesson.section_en || null;
    section.lessons.push(lesson);
    sections.set(key, section);
  }
  return [...sections.values()];
}

/** The video's id in a YouTube address, or null when it isn't one. */
export function youtubeId(url?: string | null): string | null {
  return url?.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|shorts\/|live\/|watch\?(?:.*&)?v=))([\w-]{11})/)?.[1] ?? null;
}
