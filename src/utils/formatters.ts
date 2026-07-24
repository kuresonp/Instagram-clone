export function formatNumber(num: number): string {
  if (isNaN(num)) return '0';
  if (num >= 1_000_000) {
    const formatted = (num / 1_000_000).toFixed(1);
    return formatted.endsWith('.0') ? `${Math.floor(num / 1_000_000)}M` : `${formatted}M`;
  }
  if (num >= 10_000) {
    const formatted = (num / 1_000).toFixed(1);
    return formatted.endsWith('.0') ? `${Math.floor(num / 1_000)}K` : `${formatted}K`;
  }
  return num.toLocaleString();
}

export function formatIntegerInput(val: string): number {
  const parsed = parseInt(val.replace(/,/g, ''), 10);
  return isNaN(parsed) ? 0 : parsed;
}
