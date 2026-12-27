export interface ParseArrayResult {
  values: number[];
  error: string | null;
}

export function parseNumberArray(raw: string, minLen = 1, maxLen = 24): ParseArrayResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { values: [], error: 'Enter at least one integer separated by commas or spaces.' };
  }

  const tokens = trimmed.split(/[\s,]+/).filter(Boolean);
  if (tokens.length < minLen) {
    return { values: [], error: `Provide at least ${minLen} value${minLen === 1 ? '' : 's'}.` };
  }
  if (tokens.length > maxLen) {
    return { values: [], error: `Keep array size at ${maxLen} elements or fewer for clear visualization.` };
  }

  const values: number[] = [];
  for (const token of tokens) {
    if (!/^-?\d+$/.test(token)) {
      return { values: [], error: `"${token}" is not a valid integer. Use whole numbers like 42 or -7.` };
    }
    const num = Number(token);
    if (!Number.isSafeInteger(num) || Math.abs(num) > 999) {
      return { values: [], error: `Value "${token}" must be between -999 and 999.` };
    }
    values.push(num);
  }

  return { values, error: null };
}

export function parseSingleInteger(raw: string, min = -999, max = 999): { value: number | null; error: string | null } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: 'Enter an integer value.' };
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return { value: null, error: `"${trimmed}" is not a valid integer.` };
  }
  const num = Number(trimmed);
  if (num < min || num > max) {
    return { value: null, error: `Enter a value between ${min} and ${max}.` };
  }
  return { value: num, error: null };
}

export function isArraySortedAsc(arr: number[]): boolean {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

export function generateRandomArray(size: number, min = -10, max = 99): number[] {
  const clamped = Math.max(1, Math.min(24, size));
  return Array.from({ length: clamped }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}
