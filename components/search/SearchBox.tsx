'use client';
import { Search, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { searchAlarms } from '@/lib/alarm-search';

export function SearchBox({ initialValue='', compact=false }: { initialValue?: string; compact?: boolean }) {
  const [value,setValue]=useState(initialValue); const [focused,setFocused]=useState(false);
  useEffect(()=>setValue(initialValue),[initialValue]);
  const suggestions=value.trim().length>1?searchAlarms(value).slice(0,5):[];
  const submit=(e:FormEvent)=>{e.preventDefault();if(value.trim()) window.location.href=`/search?q=${encodeURIComponent(value.trim())}`};
  return <div className={`search-wrap ${compact?'compact':''}`}>
    <form className="search-form" onSubmit={submit}>
      <Search size={compact?19:23}/><input value={value} onChange={e=>setValue(e.target.value)} onFocus={()=>setFocused(true)} onBlur={()=>setTimeout(()=>setFocused(false),150)} placeholder="输入 Alarm Code、报警名称或故障现象" aria-label="搜索 Alarm"/>
      {value&&<button type="button" className="clear-search" onClick={()=>setValue('')} aria-label="清空搜索"><X size={17}/></button>}
      <button className="search-button">查询</button>
    </form>
    {focused&&suggestions.length>0&&<div className="suggestions">{suggestions.map(alarm=><a href={`/alarm/${alarm.id}`} key={alarm.id}><span><b>{alarm.nameEn}</b><small>{alarm.nameCn}</small></span><code>{alarm.id}</code></a>)}</div>}
  </div>;
}
