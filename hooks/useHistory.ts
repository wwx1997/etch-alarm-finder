'use client';
import { useEffect, useState } from 'react';
import type { HistoryItem } from '@/types/alarm';
import { addHistory, HISTORY_KEY, readLocal, writeLocal } from '@/lib/storage';

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  useEffect(() => setHistory(readLocal<HistoryItem[]>(HISTORY_KEY, [])), []);
  const record = (alarmId: string) => setHistory(current => { const next = addHistory(current, alarmId); writeLocal(HISTORY_KEY, next); return next; });
  const clearHistory = () => { setHistory([]); writeLocal(HISTORY_KEY, []); };
  return { history, record, clearHistory };
}
