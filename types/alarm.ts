export type Severity = 'Info' | 'Warning' | 'Minor' | 'Major' | 'Critical' | 'Emergency';

export interface PossibleCause {
  priority: number; title: string; description: string; frequency: 'High' | 'Medium' | 'Low'; component: string; check: string;
}

export interface TroubleshootingStep {
  step: number; title: string; action: string; normalResult: string; abnormalResult: string; nextAction: string; risk: 'Low' | 'Medium' | 'High';
}

export interface AlarmParameter { name: string; description: string }

export interface Alarm {
  id: string; vendorAlarmCode: string; nameEn: string; nameCn: string; module: string; subsystem: string;
  severity: Severity; alarmType: string; description: string; triggerCondition: string; equipmentAction: string;
  processAbort: boolean; waferRisk: 'Low' | 'Medium' | 'High'; safetyRisk: 'Low' | 'Medium' | 'High';
  symptoms: string[]; possibleCauses: PossibleCause[]; troubleshootingSteps: TroubleshootingStep[];
  recoverySuggestions: string[]; parameters: AlarmParameter[]; components: string[]; relatedAlarmIds: string[];
  tags: string[]; verificationStatus: 'Generic Training'; version: string;
}

export interface Category { slug: string; name: string; nameCn: string; icon: string; count: number }
export interface HistoryItem { alarmId: string; viewedAt: string }
