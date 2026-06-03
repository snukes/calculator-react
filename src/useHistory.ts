import { useState } from 'react';

export interface HistoryEntry {
  expression: string;
  stored: number;
}

const STORAGE_KEY = 'calc-history';
const MAX_ENTRIES = 10;

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as HistoryEntry[];
  } catch {
    return [];
  }
}

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());

  function addEntry(expression: string, stored: number): void {
    setHistory(prev => {
      const next = [{ expression, stored }, ...prev].slice(0, MAX_ENTRIES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  return { history, addEntry };
}
