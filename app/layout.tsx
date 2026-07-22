import type { Metadata } from 'next';
import './globals.css';
import './fixes.css';
import { AppFrame } from '@/components/layout/AppFrame';

export const metadata: Metadata = {
  title: 'Etch Alarm Finder · 刻蚀机报警查询1',
  description: '面向设备工程师与学习者的本地刻蚀机 Alarm 电子手册。',
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN" data-theme="dark"><body><AppFrame>{children}</AppFrame></body></html>;
}
