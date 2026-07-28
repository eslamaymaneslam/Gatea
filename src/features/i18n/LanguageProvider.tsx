import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

type Language = 'ar' | 'en'
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; toggleLanguage: () => void }

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'ar'
    return window.localStorage.getItem('gatea-language') === 'en' ? 'en' : 'ar'
  })

  const setLanguage = (next: Language) => setLanguageState(next)

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('gatea-language', language)
  }, [language])

  const value = useMemo(() => ({ language, setLanguage, toggleLanguage: () => setLanguage(language === 'ar' ? 'en' : 'ar') }), [language])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
