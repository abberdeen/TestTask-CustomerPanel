/**
 * Formats an integer amount in kopecks into a Russian-locale RUB string.
 * Whole ruble amounts omit ",00" by default for cleaner B2B scanning,
 * while fractional kopecks are always preserved.
 */
export function formatRubFromKopecks(
  kopecks: number,
  options?: { forceDecimals?: boolean }
): string {
  const rubles = kopecks / 100;
  const hasKopecks = kopecks % 100 !== 0;
  const showDecimals = options?.forceDecimals || hasKopecks;

  return (
    new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: showDecimals ? 2 : 0,
      maximumFractionDigits: showDecimals ? 2 : 0,
    }).format(rubles) + '\u00A0₽'
  );
}

/**
 * Resolves a public asset URL so it works both at site root (Vercel/Netlify)
 * and under a subpath (GitHub Pages).
 */
export function resolvePublicUrl(path: string): string {
  const cleanPath = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${cleanPath}`;
}

/**
 * Pluralizes Russian nouns for counts (e.g. "1 позиция", "2 позиции", "5 позиций").
 */
export function pluralizeRu(
  count: number,
  one: string,
  few: string,
  many: string
): string {
  const abs = Math.abs(count) % 100;
  const lastDigit = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (lastDigit > 1 && lastDigit < 5) return few;
  if (lastDigit === 1) return one;
  return many;
}
