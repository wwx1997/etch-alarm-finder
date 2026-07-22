import type { Severity } from '@/types/alarm';
export function SeverityBadge({ severity }: { severity: Severity }) { return <span className={`severity severity-${severity.toLowerCase()}`}>{severity}</span>; }
