'use client';
import { useEffect, useState } from 'react';

export default function ThemeToggle(){
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    setDark(isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };
  return (
    <button onClick={toggle} aria-label="Toggle dark mode" style={{border:'1px solid rgba(0,0,0,.12)',padding:'8px 12px',borderRadius:12,background:'transparent',cursor:'pointer'}}>
      {dark ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}
