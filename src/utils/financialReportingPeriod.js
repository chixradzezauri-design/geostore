import { georgianBusinessDay } from './businessPeriodComparison.js';

const DAY = 86400000;
export function financialPeriodContains(value, period, reportingDay) {
  if (period === 'all') return true;
  if (!['30','90','365'].includes(period) || !Number.isFinite(reportingDay)) return false;
  const day = georgianBusinessDay(value);
  return day !== null && day >= reportingDay - (Number(period)-1)*DAY && day <= reportingDay;
}
export function financialTrendBucket(value, daily) {
  const day = georgianBusinessDay(value);
  if (day === null) return null;
  const date = new Date(day);
  const iso = date.toISOString();
  return {
    key: iso.slice(0,daily ? 10 : 7),
    label: date.toLocaleDateString('ka-GE',daily ? {day:'2-digit',month:'short',timeZone:'UTC'} : {month:'short',year:'2-digit',timeZone:'UTC'})
  };
}
