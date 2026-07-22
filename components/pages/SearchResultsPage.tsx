'use client';
import { SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { searchAlarms } from '@/lib/alarm-search';
import { SearchBox } from '@/components/search/SearchBox';
import { AlarmCard } from '@/components/alarm/AlarmCard';
import { categories } from '@/lib/alarm-data';
import { useFavorites } from '@/hooks/useFavorites';

export function SearchResultsPage({q}:{q:string}){
  const [module,setModule]=useState(''); const [severity,setSeverity]=useState(''); const [sort,setSort]=useState('relevance'); const {favorites}=useFavorites();
  const results=useMemo(()=>{let list=searchAlarms(q).filter(a=>(!module||a.module===module)&&(!severity||a.severity===severity)); if(sort==='code')list.sort((a,b)=>a.id.localeCompare(b.id));if(sort==='severity'){const rank=['Emergency','Critical','Major','Minor','Warning','Info'];list.sort((a,b)=>rank.indexOf(a.severity)-rank.indexOf(b.severity));}if(sort==='name')list.sort((a,b)=>a.nameEn.localeCompare(b.nameEn));return list},[q,module,severity,sort]);
  return <div className="page-container page-top"><SearchBox initialValue={q} compact/><div className="results-heading"><div><span className="section-kicker">SEARCH RESULTS</span><h1>{q?<>“{q}” 的查询结果</>:'全部 Alarm'}</h1><p>找到 {results.length} 条相关记录</p></div></div>
    <div className="filterbar"><span><SlidersHorizontal size={16}/>筛选</span><select value={module} onChange={e=>setModule(e.target.value)}><option value="">全部模块</option>{categories.filter(c=>c.count).map(c=><option key={c.slug}>{c.name}</option>)}</select><select value={severity} onChange={e=>setSeverity(e.target.value)}><option value="">全部等级</option>{['Warning','Minor','Major','Critical','Emergency'].map(s=><option key={s}>{s}</option>)}</select><select value={sort} onChange={e=>setSort(e.target.value)}><option value="relevance">按相关度</option><option value="code">按 Alarm Code</option><option value="severity">按等级</option><option value="name">按名称</option></select></div>
    {results.length?<div className="alarm-grid results-grid">{results.map(a=><AlarmCard alarm={a} saved={favorites.includes(a.id)} key={a.id}/>)}</div>:<div className="empty-state"><SearchCheckIcon/><h2>没有找到匹配的 Alarm</h2><p>检查 Alarm Code 是否完整，尝试英文名称、故障现象，或通过模块分类浏览。</p><a className="primary-link" href="/category/vacuum">浏览模块分类</a></div>}
  </div>;
}
function SearchCheckIcon(){return <div className="empty-icon">?</div>}
