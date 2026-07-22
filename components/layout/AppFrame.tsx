'use client';
import { BookOpenText, Clock3, FolderKanban, Heart, Home, Info, Moon, Sun } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';

const links = [
  ['/', '首页', Home], ['/category/vacuum', '分类', FolderKanban], ['/favorites', '收藏', Heart], ['/history', '最近浏览', Clock3]
] as const;

export function AppFrame({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const saved = localStorage.getItem('etch_alarm_theme');
    const next = saved !== 'light'; setDark(next); document.documentElement.dataset.theme = next ? 'dark' : 'light';
  }, []);
  const toggle = () => { const next = !dark; setDark(next); document.documentElement.dataset.theme = next ? 'dark' : 'light'; localStorage.setItem('etch_alarm_theme', next ? 'dark' : 'light'); };
  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="/"><span className="brand-mark"><BookOpenText size={20}/></span><span>Etch Alarm <b>Finder</b></span></a>
      <nav className="desktop-nav">{links.map(([href,label,Icon])=><a href={href} key={href}><Icon size={16}/>{label}</a>)}</nav>
      <div className="top-actions"><a className="icon-button" href="/about" aria-label="使用说明"><Info size={18}/></a><button className="icon-button" onClick={toggle} aria-label="切换深色模式">{dark?<Sun size={18}/>:<Moon size={18}/>}</button></div>
    </header>
    <main>{children}</main>
    <nav className="mobile-nav">{links.map(([href,label,Icon])=><a href={href} key={href}><Icon size={20}/><span>{label}</span></a>)}</nav>
  </div>;
}
