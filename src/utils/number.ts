/**
 * Strips non-numeric characters and extra decimal points from raw input.
 */
export function sanitizeNumericInput(raw: string, allowDecimal: boolean): string {
  const cleaned = allowDecimal
    ? raw.replace(/[^0-9.,]/g, '')
    : raw.replace(/[^0-9,]/g, '');

  if (!allowDecimal) {
    return cleaned;
  }

  const firstDotIndex = cleaned.indexOf('.');
  if (firstDotIndex === -1) {
    return cleaned;
  }

  return (
    cleaned.slice(0, firstDotIndex + 1) +
    cleaned.slice(firstDotIndex + 1).replace(/\./g, '')
  );
}

/**
 * Parses a numeric string (optionally containing commas) into a finite number, or null if invalid.
 */
export function parseNumericInput(raw: string): number | null {
  const cleaned = raw.replace(/,/g, '').trim();
  if (cleaned === '' || cleaned === '-' || cleaned === '.') {
    return null;
  }
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Clamps a number to [min, max].
 */
export function clampValue(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
