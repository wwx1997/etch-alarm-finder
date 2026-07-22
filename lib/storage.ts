import type { HistoryItem } from '@/types/alarm';

export const FAVORITES_KEY = 'etch_alarm_favorites';
export const HISTORY_KEY = 'etch_alarm_history';

export function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try { return JSON.parse(localStorage.getItem(key) ?? '') as T; } catch { return fallback; }
}
export function writeLocal<T>(key: string, value: T) {
  if (typeof window !== 'undefined') localStorage.setItem(key, JSON.stringify(value));
}
export function addHistory(items: HistoryItem[], alarmId: string): HistoryItem[] {
  return [{ alarmId, viewedAt: new Date().toISOString() }, ...items.filter(item => item.alarmId !== alarmId)].slice(0, 20);
}
