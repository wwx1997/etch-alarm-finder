import Fuse, { type FuseResult } from 'fuse.js';
import { alarms } from './alarm-data';
import synonyms from '@/data/synonyms.json';
import type { Alarm } from '@/types/alarm';

const fuse = new Fuse(alarms, {
  includeScore: true,
  threshold: 0.42,
  ignoreLocation: true,
  minMatchCharLength: 2,
  keys: [
    { name: 'vendorAlarmCode', weight: 1 }, { name: 'id', weight: 1 },
    { name: 'nameEn', weight: .9 }, { name: 'nameCn', weight: .9 },
    { name: 'tags', weight: .8 }, { name: 'symptoms', weight: .8 },
    { name: 'module', weight: .6 }, { name: 'subsystem', weight: .6 },
    { name: 'description', weight: .5 }, { name: 'possibleCauses.title', weight: .5 },
    { name: 'components', weight: .5 }
  ]
});

const synonymMap = synonyms as Record<string, string[]>;

export function searchAlarms(input: string): Alarm[] {
  const query = input.trim().toLowerCase();
  if (!query) return alarms;
  const terms = new Set([query]);
  Object.entries(synonymMap).forEach(([key, values]) => {
    const group = [key.toLowerCase(), ...values.map(v => v.toLowerCase())];
    if (group.some(term => term.includes(query) || query.includes(term))) group.forEach(term => terms.add(term));
  });
  const scored = new Map<string, { alarm: Alarm; score: number }>();
  for (const term of terms) {
    for (const result of fuse.search(term) as FuseResult<Alarm>[]) {
      const exactCode = result.item.id.toLowerCase() === query || result.item.vendorAlarmCode.toLowerCase() === query;
      const partialCode = result.item.id.toLowerCase().includes(query);
      const score = exactCode ? -2 : partialCode ? -1 : (result.score ?? 1);
      const current = scored.get(result.item.id);
      if (!current || score < current.score) scored.set(result.item.id, { alarm: result.item, score });
    }
  }
  return [...scored.values()].sort((a, b) => a.score - b.score).map(item => item.alarm);
}
