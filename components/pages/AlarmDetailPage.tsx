'use client';
import { AlertOctagon, ArrowLeft, CheckCircle2, ChevronRight, CircleAlert, Gauge, ShieldAlert, Wrench } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { alarmMap, getAlarm } from '@/lib/alarm-data';
import { useHistory } from '@/hooks/useHistory';
import { FavoriteButton } from '@/components/alarm/FavoriteButton';
import { SeverityBadge } from '@/components/alarm/SeverityBadge';

export function AlarmDetailPage({id}:{id:string}){
  const alarm=getAlarm(id);const {record}=useHistory();const recorded=useRef(false);
  const goBack=()=>{
    const cameFromThisApp=document.referrer.startsWith(window.location.origin);
    if(cameFromThisApp&&window.history.length>1) window.history.back();
    else window.location.href='/';
  };
  useEffect(()=>{if(alarm&&!recorded.current){recorded.current=true;record(alarm.id)}},[alarm,record]);
  if(!alarm)return <div className="page-container page-top"><div className="empty-state"><h1>Alarm 不存在</h1><a className="primary-link" href="/">返回首页</a></div></div>;
  const high=['Critical','Emergency'].includes(alarm.severity)||alarm.safetyRisk==='High';
  return <div className="page-container detail-page">
    <button type="button" className="back-link" onClick={goBack} aria-label="返回上一页"><ArrowLeft size={16}/>返回</button>
    {high&&<div className="critical-banner"><AlertOctagon size={25}/><div><b>高风险 Alarm · 请停止进一步操作</b><p>按照厂内 SOP、EHS 和 LOTO 流程处理；不要绕过 Interlock 或尝试未经授权的维修。</p></div></div>}
    <header className="detail-hero"><div><code>{alarm.id}</code><h1>{alarm.nameEn}</h1><p>{alarm.nameCn}</p><div className="detail-tags"><span>{alarm.module}</span><SeverityBadge severity={alarm.severity}/><span>{alarm.alarmType}</span><span>Wafer Risk: {alarm.waferRisk}</span></div></div><FavoriteButton id={alarm.id}/></header>
    <div className="detail-layout"><div className="detail-content">
      <DetailSection number="01" title="Alarm 描述"><p className="lead-copy">{alarm.description}</p></DetailSection>
      <DetailSection number="02" title="触发条件"><p>{alarm.triggerCondition}</p><p className="note"><CircleAlert size={16}/>具体阈值以设备配置、Recipe 和厂商手册为准。</p></DetailSection>
      <DetailSection number="03" title="可能影响"><div className="impact-grid"><Impact label="Process Abort" value={alarm.processAbort?'可能':'通常不会'}/><Impact label="Equipment Action" value={alarm.equipmentAction}/><Impact label="Wafer Risk" value={alarm.waferRisk}/><Impact label="Safety Risk" value={alarm.safetyRisk}/></div><ul className="bullet-list">{alarm.symptoms.map(x=><li key={x}>{x}</li>)}</ul></DetailSection>
      <DetailSection number="04" title="可能原因"><div className="cause-list">{alarm.possibleCauses.map(c=><article className="cause-card" key={c.priority}><div className="cause-order">{String(c.priority).padStart(2,'0')}</div><div className="cause-body"><div className="cause-title"><h3>{c.title}</h3><span className={`frequency freq-${c.frequency.toLowerCase()}`}>{c.frequency}</span></div><p>{c.description}</p><div className="cause-check"><b>建议检查</b><span>{c.check}</span></div><small>关联部件 · {c.component}</small></div></article>)}</div></DetailSection>
      <DetailSection number="05" title="Troubleshooting"><p className="section-intro">按照顺序检查，先记录现场状态，再进行授权范围内的操作。</p><div className="steps">{alarm.troubleshootingSteps.map(s=><article className="step-card" key={s.step}><div className="step-marker"><span>{s.step}</span><i></i></div><div className="step-body"><div className="step-heading"><h3>{s.title}</h3><span className={`risk risk-${s.risk.toLowerCase()}`}>Risk {s.risk}</span></div><p className="step-action">{s.action}</p><div className="result-grid"><div><b className="normal"><CheckCircle2 size={15}/>正常表现</b><p>{s.normalResult}</p></div><div><b className="abnormal"><CircleAlert size={15}/>异常表现</b><p>{s.abnormalResult}</p></div></div><div className="next-action"><ChevronRight size={16}/><span><b>下一步：</b>{s.nextAction}</span></div></div></article>)}</div></DetailSection>
      <DetailSection number="06" title="Recovery 恢复建议"><ol className="recovery-list">{alarm.recoverySuggestions.map((x,i)=><li key={x}><span>{i+1}</span>{x}</li>)}</ol></DetailSection>
      <DetailSection number="07" title="相关参数与部件"><div className="parameter-list">{alarm.parameters.map(p=><div key={p.name}><Gauge size={18}/><span><b>{p.name}</b><small>{p.description}</small></span></div>)}</div><div className="chip-row">{alarm.components.map(c=><span key={c}>{c}</span>)}</div></DetailSection>
      <DetailSection number="08" title="相关 Alarm"><div className="related-list">{alarm.relatedAlarmIds.map(id=>alarmMap.get(id)).filter(Boolean).map(a=><a href={`/alarm/${a!.id}`} key={a!.id}><span><code>{a!.id}</code><b>{a!.nameEn}</b><small>{a!.nameCn}</small></span><ChevronRight size={17}/></a>)}</div></DetailSection>
      <DetailSection number="09" title="标签"><div className="chip-row">{alarm.tags.map(t=><a href={`/search?q=${encodeURIComponent(t)}`} key={t}>#{t}</a>)}</div></DetailSection>
      <div className="disclaimer"><ShieldAlert size={21}/><p>本内容仅用于学习和故障排查参考，不替代设备厂商手册、厂内 SOP、EHS 规定和工程师现场判断。涉及危险气体、高压、RF、电气、真空腔体或机械运动部件时，请按照授权流程和安全规范操作。</p></div>
    </div><aside className="detail-sidebar"><div className="info-panel"><span className="section-kicker">BASIC INFO</span><h3>基础信息</h3>{[['Internal Alarm ID',alarm.id],['Vendor Alarm Code',alarm.vendorAlarmCode||'未指定（通用）'],['Module',alarm.module],['Subsystem',alarm.subsystem],['Severity',alarm.severity],['Alarm Type',alarm.alarmType],['Equipment Action',alarm.equipmentAction],['Wafer Risk',alarm.waferRisk],['Safety Risk',alarm.safetyRisk],['Verification',alarm.verificationStatus],['Data Version',alarm.version]].map(([k,v])=><div className="info-row" key={k}><span>{k}</span><b>{v}</b></div>)}</div><div className="safety-card"><Wrench size={20}/><b>安全边界</b><p>仅执行厂内授权操作。禁止绕过保护、带电拆机或修改安全参数。</p></div></aside></div>
  </div>;
}
function DetailSection({number,title,children}:{number:string;title:string;children:React.ReactNode}){return <section className="detail-section"><div className="detail-section-title"><span>{number}</span><h2>{title}</h2></div>{children}</section>}
function Impact({label,value}:{label:string;value:string}){return <div><small>{label}</small><b>{value}</b></div>}
