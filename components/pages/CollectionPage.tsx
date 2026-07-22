'use client';
import { Clock3, Heart, Trash2 } from 'lucide-react';
import { alarmMap } from '@/lib/alarm-data';
import { AlarmCard } from '@/components/alarm/AlarmCard';
import { useFavorites } from '@/hooks/useFavorites';
import { useHistory } from '@/hooks/useHistory';

export function CollectionPage({mode}:{mode:'favorites'|'history'}){const fav=useFavorites();const hist=useHistory();const ids=mode==='favorites'?fav.favorites:hist.history.map(x=>x.alarmId);const list=ids.map(id=>alarmMap.get(id)).filter(Boolean);const clear=mode==='favorites'?fav.clearFavorites:hist.clearHistory;const Icon=mode==='favorites'?Heart:Clock3;return <div className="page-container page-top"><div className="list-page-heading"><div className="heading-icon"><Icon size={22}/></div><div><span className="section-kicker">LOCAL STORAGE</span><h1>{mode==='favorites'?'我的收藏':'最近浏览'}</h1><p>{mode==='favorites'?'保存在当前浏览器中的常用 Alarm。':'按最近打开时间倒序保存，最多 20 条。'}</p></div>{list.length>0&&<button className="danger-ghost" onClick={clear}><Trash2 size={15}/>清空</button>}</div>{list.length?<div className="alarm-grid results-grid">{list.map(a=><AlarmCard alarm={a!} saved={fav.favorites.includes(a!.id)} key={a!.id}/>)}</div>:<div className="empty-state"><Icon size={35}/><h2>{mode==='favorites'?'还没有收藏':'还没有浏览记录'}</h2><p>{mode==='favorites'?'在 Alarm 详情页点击收藏，常用信息会出现在这里。':'打开任意 Alarm 后，系统会在本机记录最近浏览。'}</p><a className="primary-link" href="/">返回首页查询</a></div>}</div>}
