import { Outlet, HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from '@/features/theme/ThemeProvider'
import { LanguageProvider } from '@/features/i18n/LanguageProvider'
import { AuthProvider } from '@/features/auth/AuthProvider'
import { GateaToaster } from '@/components/ui/toaster'
import { createQueryClient } from '@/lib/query-client'
import '@/styles/globals.css'

const queryClient = createQueryClient()

export const Route = createRootRoute({
  head: () => ({ meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }, { title: 'Gatea — منصة أسامة مصطفى التعليمية' }, { name: 'description', content: 'Gatea منصة تعليمية احترافية لطلاب الثانوية العامة في مصر.' }] }),
  component: RootComponent,
})

function RootComponent() {
  return <RootDocument><QueryClientProvider client={queryClient}><ThemeProvider><LanguageProvider><AuthProvider><Outlet/><GateaToaster/></AuthProvider></LanguageProvider></ThemeProvider></QueryClientProvider></RootDocument>
}
function RootDocument({ children }: { children: React.ReactNode }) { return <html lang="ar" dir="rtl"><head><HeadContent/></head><body>{children}<Scripts/></body></html> }
