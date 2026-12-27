/** The calculations behind the student tools, kept apart from the screens so they can be checked on their own. */

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const MISSING = ['?', '؟', '-', 'na', 'n/a', 'null'];

/** Shows a number with Western digits, as the textbook's formulas do. */
export function format(value: number, digits = 2): string {
  return value.toLocaleString('en-US', { maximumFractionDigits: digits }).replace(/^-0$/, '0');
}

const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;

// ---------- Data size ----------

export const SIZE_UNITS = ['bit', 'B', 'KB', 'MB', 'GB', 'TB'] as const;
export type SizeUnit = (typeof SIZE_UNITS)[number];

export function toBits(value: number, unit: SizeUnit): number {
  return unit === 'bit' ? value : value * 8 * 1024 ** (SIZE_UNITS.indexOf(unit) - 1);
}

export function fromBits(bits: number, unit: SizeUnit): number {
  return bits / toBits(1, unit);
}

/** The largest unit that keeps the number at 1 or more. */
export function bestUnit(bits: number): SizeUnit {
  return [...SIZE_UNITS].reverse().find((unit) => unit !== 'bit' && fromBits(bits, unit) >= 1) ?? 'bit';
}

// ---------- Lists of numbers typed by the student ----------

export interface ParsedNumbers {
  values: (number | null)[]; // null is a missing value
  invalid: string[];
}

export function parseNumbers(text: string): ParsedNumbers {
  const result: ParsedNumbers = { values: [], invalid: [] };
  const western = text.replace(/[٠-٩]/g, (digit) => String(ARABIC_DIGITS.indexOf(digit))).replace(/٫/g, '.');
  for (const token of western.split(/[\s,،;؛]+/).filter(Boolean)) {
    if (MISSING.includes(token.toLowerCase())) {
      result.values.push(null);
    } else if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(token)) {
      result.values.push(Number(token));
    } else {
      result.invalid.push(token);
    }
  }
  return result;
}

// ---------- Algorithms ----------

export type AlgorithmId = 'linear' | 'binary' | 'bubble' | 'selection';

export interface AlgorithmStep {
  items: number[];
  /** Positions being compared or swapped. */
  active: number[];
  /** Positions that are settled: sorted, or the item that was found. */
  done: number[];
  /** Positions a binary search has ruled out. */
  excluded: number[];
  /** Translation key suffix and its values. */
  message: string;
  params: Record<string, number>;
  comparisons: number;
  swaps: number;
}

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i);

export function runAlgorithm(id: AlgorithmId, input: number[], target: number): AlgorithmStep[] {
  const items = [...input];
  const n = items.length;
  const steps: AlgorithmStep[] = [];
  let comparisons = 0;
  let swaps = 0;
  const add = (message: string, params: Record<string, number> = {}, marks: Partial<Pick<AlgorithmStep, 'active' | 'done' | 'excluded'>> = {}) =>
    steps.push({ items: [...items], active: [], done: [], excluded: [], ...marks, message, params, comparisons, swaps });

  if (id === 'binary') {
    items.sort((a, b) => a - b);
  }
  add(id === 'binary' ? 'START_BINARY' : 'START');

  if (id === 'linear') {
    for (let i = 0; i < n; i++) {
      comparisons++;
      if (items[i] === target) {
        add('FOUND', { target, position: i + 1 }, { done: [i] });
        return steps;
      }
      add('NOT_EQUAL', { value: items[i], target }, { active: [i], excluded: range(0, i) });
    }
    add('NOT_FOUND', { target }, { excluded: range(0, n) });
  }

  if (id === 'binary') {
    let low = 0;
    let high = n - 1;
    while (low <= high) {
      const middle = Math.floor((low + high) / 2);
      const excluded = [...range(0, low), ...range(high + 1, n)];
      comparisons++;
      if (items[middle] === target) {
        add('FOUND', { target, position: middle + 1 }, { done: [middle], excluded });
        return steps;
      }
      const goRight = items[middle] < target;
      add(goRight ? 'GO_RIGHT' : 'GO_LEFT', { value: items[middle], target }, { active: [middle], excluded });
      if (goRight) {
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
    add('NOT_FOUND', { target }, { excluded: range(0, n) });
  }

  if (id === 'bubble') {
    for (let end = n - 1; end > 0; end--) {
      let swapped = false;
      const done = range(end + 1, n);
      for (let j = 0; j < end; j++) {
        const [a, b] = [items[j], items[j + 1]];
        comparisons++;
        if (a > b) {
          [items[j], items[j + 1]] = [b, a];
          swaps++;
          swapped = true;
          add('SWAP', { a, b }, { active: [j, j + 1], done });
        } else {
          add('KEEP', { a, b }, { active: [j, j + 1], done });
        }
      }
      if (!swapped) {
        break; // a pass without swaps means the list is sorted
      }
    }
    add('SORTED', {}, { done: range(0, n) });
  }

  if (id === 'selection') {
    for (let i = 0; i < n - 1; i++) {
      const done = range(0, i);
      let smallest = i;
      for (let j = i + 1; j < n; j++) {
        const [value, best] = [items[j], items[smallest]];
        comparisons++;
        if (value < best) {
          smallest = j;
          add('NEW_MIN', { value, best }, { active: [j], done });
        } else {
          add('KEEP_MIN', { value, best }, { active: [smallest, j], done });
        }
      }
      if (smallest !== i) {
        [items[i], items[smallest]] = [items[smallest], items[i]];
        swaps++;
      }
      add('PLACE_MIN', { value: items[i], position: i + 1 }, { active: [i], done });
    }
    add('SORTED', {}, { done: range(0, n) });
  }

  return steps;
}

// ---------- Encryption ----------

const ALPHABETS = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];

/** Shifts each letter along its alphabet; a negative key shifts back. Everything else stays as it is. */
export function caesar(text: string, key: number): string {
  return [...text].map((char) => {
    const alphabet = ALPHABETS.find((letters) => letters.includes(char));
    if (!alphabet) {
      return char;
    }
    const size = alphabet.length;
    return alphabet[(((alphabet.indexOf(char) + key) % size) + size) % size];
  }).join('');
}

export interface RsaKeys {
  p: number;
  q: number;
  n: number;
  phi: number;
  e: number;
  d: number;
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

export function rsaKeys(p: number, q: number): RsaKeys {
  const phi = (p - 1) * (q - 1);
  let e = 3;
  while (gcd(e, phi) !== 1) {
    e += 2;
  }
  let d = 1;
  while ((d * e) % phi !== 1 || d === e) {
    d++; // d must differ from e, or the example would have the same key on both sides
  }
  return { p, q, n: p * q, phi, e, d };
}

export function powMod(base: number, exponent: number, modulus: number): number {
  let result = 1;
  for (let i = 0; i < exponent; i++) {
    result = (result * base) % modulus;
  }
  return result;
}

// ---------- Risk ----------

export type RiskGrade = 'VERY_LOW' | 'LOW' | 'MEDIUM' | 'HIGH' | 'VERY_HIGH';

/** The textbook's matrix (figure 2.3.2), with impact and likelihood from 1 to 3. */
export function riskGrade(impact: number, likelihood: number): RiskGrade {
  const score = impact * likelihood;
  return score >= 9 ? 'VERY_HIGH' : score >= 6 ? 'HIGH' : score >= 3 ? 'MEDIUM' : score === 2 ? 'LOW' : 'VERY_LOW';
}

// ---------- A/B test ----------

/** Two-sided p-value for the difference between two conversion rates, or null when it can't be calculated. */
export function abPValue(usersA: number, conversionsA: number, usersB: number, conversionsB: number): number | null {
  const pooled = (conversionsA + conversionsB) / (usersA + usersB);
  const error = Math.sqrt(pooled * (1 - pooled) * (1 / usersA + 1 / usersB));
  return error > 0 ? 2 * (1 - normalCdf(Math.abs(conversionsA / usersA - conversionsB / usersB) / error)) : null;
}

/** The z-test above needs at least 5 expected successes and failures in each group. */
export function abSampleIsEnough(usersA: number, conversionsA: number, usersB: number, conversionsB: number): boolean {
  const pooled = (conversionsA + conversionsB) / (usersA + usersB);
  return Math.min(usersA, usersB) * Math.min(pooled, 1 - pooled) >= 5;
}

/** Abramowitz and Stegun 7.1.26: accurate to about 7 decimal places. */
function normalCdf(z: number): number {
  const x = z / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  return 0.5 * (2 - poly * Math.exp(-x * x));
}

// ---------- Describing data ----------

export interface Summary {
  mean: number;
  median: number;
  min: number;
  max: number;
  /** Population standard deviation (divided by n), which gives standardized data a deviation of exactly 1. */
  sd: number;
  /** Values beyond 1.5 times the interquartile range. */
  low: number;
  high: number;
}

function quantile(sorted: number[], q: number): number {
  const position = (sorted.length - 1) * q;
  const below = Math.floor(position);
  return sorted[below] + (position - below) * ((sorted[below + 1] ?? sorted[below]) - sorted[below]);
}

export function summarize(values: number[]): Summary {
  const sorted = [...values].sort((a, b) => a - b);
  const average = mean(values);
  const [q1, q3] = [quantile(sorted, 0.25), quantile(sorted, 0.75)];
  return {
    mean: average,
    median: quantile(sorted, 0.5),
    min: sorted[0],
    max: sorted[sorted.length - 1],
    sd: Math.sqrt(mean(values.map((value) => (value - average) ** 2))),
    low: q1 - 1.5 * (q3 - q1),
    high: q3 + 1.5 * (q3 - q1)
  };
}

// ---------- Regression ----------

export interface Regression {
  a: number;
  b: number;
  /** Null when every y is the same, so there is no variation to explain. */
  r2: number | null;
  rmse: number;
  mae: number;
}

/** Least squares line y = ax + b, or null when there is no single line: under 2 points, or one repeated x. */
export function linearRegression(x: number[], y: number[]): Regression | null {
  const [meanX, meanY] = [mean(x), mean(y)];
  const spreadX = x.reduce((sum, value) => sum + (value - meanX) ** 2, 0);
  if (x.length < 2 || spreadX === 0) {
    return null;
  }
  const a = x.reduce((sum, value, i) => sum + (value - meanX) * (y[i] - meanY), 0) / spreadX;
  const b = meanY - a * meanX;
  const residuals = y.map((value, i) => value - (a * x[i] + b));
  const squares = residuals.reduce((sum, value) => sum + value ** 2, 0);
  const spreadY = y.reduce((sum, value) => sum + (value - meanY) ** 2, 0);
  return {
    a,
    b,
    r2: spreadY === 0 ? null : 1 - squares / spreadY,
    rmse: Math.sqrt(squares / y.length),
    mae: mean(residuals.map(Math.abs))
  };
}

// ---------- Neuron and language model ----------

export type Activation = 'step' | 'sigmoid' | 'relu';

export function activate(sum: number, activation: Activation): number {
  switch (activation) {
    case 'step': return sum >= 0 ? 1 : 0;
    case 'sigmoid': return 1 / (1 + Math.exp(-sum));
    case 'relu': return Math.max(0, sum);
  }
}

/** Turns scores into probabilities; a low temperature favours the top score, a high one evens them out. */
export function softmax(scores: number[], temperature: number): number[] {
  const top = Math.max(...scores);
  const weights = scores.map((score) => Math.exp((score - top) / temperature));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight) => weight / total);
}
