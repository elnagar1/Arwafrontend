export interface ImportedQuestion {
  text: string;
  text_en: string | null;
  options: string[];
  options_en: string[] | null;
  correct: number;
  explanation: string | null;
  explanation_en: string | null;
  difficulty: string;
}

export interface ImportResult {
  rows: ImportedQuestion[];
  /** Row number in the pasted text, and a translation key. */
  errors: { row: number; message: string }[];
}

/** The sheet's columns, in order. The ones from "Question (English)" on are optional. */
export const IMPORT_COLUMNS = [
  'السؤال', 'اختيار 1', 'اختيار 2', 'اختيار 3', 'اختيار 4', 'رقم الإجابة الصحيحة', 'الشرح', 'الصعوبة',
  'Question (English)', 'Option 1', 'Option 2', 'Option 3', 'Option 4', 'Explanation (English)'
];

const CORRECT = 5;
const DIFFICULTIES: Record<string, string> = {
  '': 'medium', سهل: 'easy', متوسط: 'medium', صعب: 'hard', easy: 'easy', medium: 'medium', hard: 'hard'
};

/** Reads rows copied from Excel or Google Sheets. */
export function parseQuestions(text: string): ImportResult {
  const result: ImportResult = { rows: [], errors: [] };
  cells(text).forEach((row, index) => {
    const isHeader = index === 0 && row[0] === IMPORT_COLUMNS[0];
    if (isHeader || row.every((cell) => !cell)) return;
    const question = toQuestion(row);
    typeof question === 'string' ? result.errors.push({ row: index + 1, message: question }) : result.rows.push(question);
  });
  return result;
}

function toQuestion(row: string[]): ImportedQuestion | string {
  const cell = (index: number) => row[index] ?? '';
  const options = withoutTrailingBlanks([1, 2, 3, 4].map(cell));
  const optionsEn = withoutTrailingBlanks([9, 10, 11, 12].map(cell));
  const correct = Number(latinDigits(cell(CORRECT)) || NaN);
  const difficulty = DIFFICULTIES[cell(7).toLowerCase()];

  if (!cell(0)) return 'IMPORT.ERR_TEXT';
  if (options.length < 2 || options.includes('')) return 'IMPORT.ERR_OPTIONS';
  if (!Number.isInteger(correct) || correct < 1 || correct > options.length) return 'IMPORT.ERR_CORRECT';
  if (!difficulty) return 'IMPORT.ERR_DIFFICULTY';
  if (optionsEn.length && (optionsEn.length !== options.length || optionsEn.includes(''))) return 'IMPORT.ERR_ENGLISH';

  return {
    text: cell(0), text_en: cell(8) || null,
    options, options_en: optionsEn.length ? optionsEn : null,
    correct: correct - 1, difficulty,
    explanation: cell(6) || null, explanation_en: cell(13) || null
  };
}

function withoutTrailingBlanks(items: string[]): string[] {
  while (items.length && !items.at(-1)) items.pop();
  return items;
}

function latinDigits(text: string): string {
  return text.replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
}

/** Splits tab-separated text. A cell with line breaks or quotes inside comes wrapped in quotes. */
function cells(text: string): string[][] {
  const rows: string[][] = [[]];
  const pattern = /(?:"((?:[^"]|"")*)"(?=[\t\r\n]|$)|([^\t\r\n]*))(\t|\r?\n|\r|$)/g;
  for (const match of text.matchAll(pattern)) {
    rows.at(-1)!.push((match[1]?.replace(/""/g, '"') ?? match[2]).trim());
    if (match[3] === '') break; // the end of the text
    if (match[3] !== '\t') rows.push([]);
  }
  return rows;
}
