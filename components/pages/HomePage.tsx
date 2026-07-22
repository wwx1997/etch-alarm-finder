'use client';
import { ArrowRight, Clock3, Database, Heart, SearchCheck, ShieldCheck } from 'lucide-react';
import { alarms, alarmMap, categories } from '@/lib/alarm-data';
import { useFavorites } from '@/hooks/useFavorites';
import { useHistory } from '@/hooks/useHistory';
import { SearchBox } from '@/components/search/SearchBox';
import { AlarmCard } from '@/components/alarm/AlarmCard';

const commonIds=['ETCH-VAC-0001','ETCH-VAC-0003','ETCH-PLASMA-0001','ETCH-PLASMA-0002','ETCH-RF-0004','ETCH-RF-0001','ETCH-MATCH-0001','ETCH-ESC-0001','ETCH-HE-0001','ETCH-GAS-0001','ETCH-ROBOT-0001','ETCH-LL-0001'];

export function HomePage(){
  const {favorites}=useFavorites(); const {history}=useHistory();
  const recent=history.slice(0,4).map(item=>({item,alarm:alarmMap.get(item.alarmId)})).filter(x=>x.alarm);
  return <>
    <section className="hero"><div className="hero-grid"></div><div className="hero-inner">
      <div className="eyebrow"><span></span> LOCAL KNOWLEDGE BASE · GENERIC TRAINING</div>
      <h1>刻蚀机报警，<em>快速定位。</em></h1>
      <p>输入 Alarm Code、名称或现场故障现象，快速查看含义、原因、排查顺序与安全恢复建议。</p>
      <SearchBox/>
      <div className="example-row"><span>试试：</span>{['反射功率高','等离子点不着','抽不上真空','RF-0004'].map(q=><a key={q} href={`/search?q=${encodeURIComponent(q)}`}>{q}</a>)}</div>
      <div className="hero-stats"><span><Database size={17}/><b>{alarms.length}</b> 条训练 Alarm</span><span><SearchCheck size={17}/> 中英双语搜索</span><span><ShieldCheck size={17}/> 安全边界提示</span></div>
    </div></section>
    <div className="page-container home-content">
      <section className="section"><div className="section-heading"><div><span className="section-kicker">SYSTEM MAP</span><h2>按系统模块浏览</h2></div><a href="/category/vacuum">查看全部 <ArrowRight size={15}/></a></div>
        <div className="category-grid">{categories.map((c,i)=><a className="category-card" href={`/category/${c.slug}`} key={c.slug}><span className="category-index">{String(i+1).padStart(2,'0')}</span><div><h3>{c.name}</h3><p>{c.nameCn}</p></div><strong>{c.count}<small> ALARMS</small></strong></a>)}</div>
      </section>
      <section className="section"><div className="section-heading"><div><span className="section-kicker">QUICK ACCESS</span><h2>常见 Alarm</h2></div><a href="/search">浏览全部 <ArrowRight size={15}/></a></div>
        <div className="alarm-grid">{commonIds.slice(0,6).map(id=><AlarmCard key={id} alarm={alarmMap.get(id)!} saved={favorites.includes(id)}/>)}</div>
      </section>
      <div className="dashboard-row">
        <section className="mini-panel"><div className="mini-title"><span><Clock3 size={17}/>最近浏览</span><a href="/history">全部</a></div>{recent.length?recent.map(({item,alarm})=><a className="mini-item" href={`/alarm/${alarm!.id}`} key={alarm!.id}><div><code>{alarm!.id}</code><b>{alarm!.nameCn}</b></div><time>{new Date(item.viewedAt).toLocaleDateString('zh-CN')}</time></a>):<p className="empty-mini">查看 Alarm 后会显示在这里。</p>}</section>
        <section className="mini-panel"><div className="mini-title"><span><Heart size={17}/>我的收藏</span><a href="/favorites">全部</a></div>{favorites.slice(0,4).map(id=>alarmMap.get(id)).filter(Boolean).map(alarm=><a className="mini-item" href={`/alarm/${alarm!.id}`} key={alarm!.id}><div><code>{alarm!.id}</code><b>{alarm!.nameCn}</b></div><ArrowRight size={15}/></a>)}{!favorites.length&&<p className="empty-mini">收藏常用 Alarm，刷新后仍会保留。</p>}</section>
      </div>
    </div>
  </>;
}
