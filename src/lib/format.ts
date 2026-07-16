import i18n from './i18n';

/** Formata unidades mínimas (cêntimos) na moeda dada. */
export function formatMoney(amountMinor: number, currency: string, opts?: { compact?: boolean }): string {
  const locale = i18n.language === 'pt' ? 'pt-PT' : 'en-GB';
  const value = amountMinor / 100;
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: opts?.compact && value >= 100 ? 0 : 2,
    minimumFractionDigits: opts?.compact ? 0 : undefined,
  }).format(value);
}

export function formatDate(iso: string, opts?: Intl.DateTimeFormatOptions): string {
  const locale = i18n.language === 'pt' ? 'pt-PT' : 'en-GB';
  return new Date(iso).toLocaleDateString(locale, opts ?? { day: 'numeric', month: 'short' });
}

export function formatDateRange(startIso: string, endIso: string): string {
  const locale = i18n.language === 'pt' ? 'pt-PT' : 'en-GB';
  const start = new Date(startIso);
  const end = new Date(endIso);
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  const startStr = start.toLocaleDateString(locale, { day: 'numeric', month: sameMonth ? undefined : 'short' });
  const endStr = end.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
  return `${startStr} – ${endStr}`;
}

export function tripDurationDays(startIso: string, endIso: string): number {
  const ms = new Date(endIso).getTime() - new Date(startIso).getTime();
  return Math.round(ms / 86_400_000) + 1;
}

export function formatCompactCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10_000 ? 0 : 1)}k`;
  return String(n);
}
