import { Lang } from '../i18n/language.service';

/** One weekly session. Times are "HH:mm" in the teacher's local time. */
export interface Slot {
  /** 0 is Sunday. */
  day: number;
  start: string;
  end: string;
}

export interface StudyGroup {
  id: number;
  name: string;
  name_en?: string | null;
  details?: string | null;
  details_en?: string | null;
  schedule: Slot[];
  start_date: string;
  end_date?: string | null;
}

export interface OpenGroup extends StudyGroup {
  seats_left: number;
}

/** A group's meeting on a given date ("YYYY-MM-DD"). */
export interface Session {
  group: OpenGroup;
  date: string;
  start: string;
  end: string;
}

export const GRADES = ['prep_1', 'prep_2', 'prep_3', 'sec_1', 'sec_2', 'sec_3', 'other'];

/** Days in the order an Egyptian week is read, Saturday first. */
export const WEEK_DAYS = [6, 0, 1, 2, 3, 4, 5];

const TIME_ZONE = 'Africa/Cairo';

// Dates are handled as UTC midnights, so the visitor's own time zone can't shift them.
const toDate = (date: string) => new Date(`${date}T00:00:00Z`);
const toText = (date: Date) => date.toISOString().slice(0, 10);

/** The current time in Cairo as "YYYY-MM-DDTHH:mm". */
export function cairoNow(): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)!.value;
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`;
}

export function addDays(date: string, days: number): string {
  const result = toDate(date);
  result.setUTCDate(result.getUTCDate() + days);
  return toText(result);
}

/** First day of the month `offset` months away from the one containing `date`. */
export function monthStart(date: string, offset = 0): string {
  const [year, month] = date.split('-').map(Number);
  return toText(new Date(Date.UTC(year, month - 1 + offset, 1)));
}

/** The month's dates, led by nulls so that the first one falls under its week day. */
export function monthCells(month: string): (string | null)[] {
  const cells: (string | null)[] = Array(WEEK_DAYS.indexOf(toDate(month).getUTCDay())).fill(null);
  for (let date = month; date < monthStart(month, 1); date = addDays(date, 1)) {
    cells.push(date);
  }
  return cells;
}

/** Sessions on a date that haven't started yet, earliest first. */
export function sessionsOn(groups: OpenGroup[], date: string, now: string): Session[] {
  const day = toDate(date).getUTCDay();
  return groups
    .filter((group) => date >= group.start_date && (!group.end_date || date <= group.end_date))
    .flatMap((group) => group.schedule
      .filter((slot) => slot.day === day && `${date}T${slot.start}` > now)
      .map((slot) => ({ group, date, start: slot.start, end: slot.end })))
    .sort((a, b) => a.start.localeCompare(b.start));
}

// The site writes numbers with Latin digits in both languages.
const locale = (lang: Lang) => (lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB');

export function formatDate(date: string, lang: Lang, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale(lang), { ...options, timeZone: 'UTC' }).format(toDate(date));
}

export function formatDay(day: number, lang: Lang, weekday: 'long' | 'short' = 'long'): string {
  return formatDate(addDays('2023-01-01', day), lang, { weekday }); // 1 January 2023 was a Sunday
}

export function formatTime(time: string, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'UTC' })
    .format(new Date(`2023-01-01T${time.slice(0, 5)}:00Z`));
}

export function formatTimestamp(timestamp: string, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), { dateStyle: 'medium', timeStyle: 'short', hour12: true, timeZone: TIME_ZONE })
    .format(new Date(timestamp));
}
