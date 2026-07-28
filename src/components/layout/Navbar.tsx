import { Link } from '@tanstack/react-router'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '@/features/i18n/LanguageProvider'
import { useTheme } from '@/features/theme/ThemeProvider'
import { useAuth } from '@/features/auth/AuthProvider'

const links = [
  ['/','الرئيسية'], ['/courses','الكورسات'], ['/teacher','الأستاذ'], ['/about','عن المنصة'], ['/contact','تواصل معنا'],
] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { language, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/90">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-10 place-items-center rounded-xl bg-blue-700 font-black text-white shadow-lg shadow-blue-700/20">G</span>
          <span className="text-xl font-black tracking-tight text-slate-950 dark:text-white">Gatea</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(([to, label]) => <Link key={to} to={to} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-blue-700 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-blue-400">{language === 'ar' ? label : ({'/':'Home','/courses':'Courses','/teacher':'Teacher','/about':'About','/contact':'Contact'} as Record<string,string>)[to]}</Link>)}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <button aria-label="تغيير اللغة" onClick={toggleLanguage} className="rounded-lg px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900">{language === 'ar' ? 'EN' : 'AR'}</button>
          <button aria-label="تغيير المظهر" onClick={toggleTheme} className="grid size-10 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900">{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
          {user ? <Link to="/student" className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800">لوحة الطالب</Link> : <Link to="/auth/login" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-blue-300 dark:border-slate-700 dark:text-white">تسجيل الدخول</Link>}
        </div>
        <button className="grid size-10 place-items-center rounded-lg lg:hidden" aria-label="فتح القائمة" onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden"><nav className="mx-auto flex max-w-7xl flex-col gap-1">{links.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-semibold hover:bg-slate-100 dark:hover:bg-slate-900">{language === 'ar' ? label : ({'/':'Home','/courses':'Courses','/teacher':'Teacher','/about':'About','/contact':'Contact'} as Record<string,string>)[to]}</Link>)}<div className="mt-2 flex gap-2"><button onClick={toggleLanguage} className="flex-1 rounded-xl border px-4 py-3 font-bold">{language === 'ar' ? 'English' : 'العربية'}</button><button onClick={toggleTheme} className="grid size-12 place-items-center rounded-xl border">{theme === 'dark' ? <Sun/> : <Moon/>}</button></div></nav></div>}
    </header>
  )
}
