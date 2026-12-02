// Visualization only: no change to report amounts or verification gates.
export function financeVisualWidths(values) {
  if (!Array.isArray(values) || !values.length || values.some(value => typeof value !== 'number' || !Number.isFinite(value) || value < 0)) return null;
  const max = values.reduce((highest, value) => Math.max(highest, value), 0);
  return values.map(value => max === 0 ? 0 : Math.min(100, (value / max) * 100));
}
export function financeVisualShare(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100 ? value : null;
}
