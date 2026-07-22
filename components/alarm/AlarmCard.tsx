import { ArrowUpRight, Bookmark, CircleGauge } from 'lucide-react';
import type { Alarm } from '@/types/alarm';
import { SeverityBadge } from './SeverityBadge';

export function AlarmCard({ alarm, saved=false }: { alarm: Alarm; saved?: boolean }) {
  return <a className="alarm-card" href={`/alarm/${alarm.id}`}>
    <div className="card-top"><code>{alarm.id}</code><span className="card-icons">{saved&&<Bookmark size={15} fill="currentColor"/>}<ArrowUpRight size={17}/></span></div>
    <h3>{alarm.nameEn}</h3><p className="cn-name">{alarm.nameCn}</p>
    <div className="card-meta"><span><CircleGauge size={14}/>{alarm.module}</span><SeverityBadge severity={alarm.severity}/></div>
    <p className="card-description">{alarm.description}</p>
  </a>;
}
