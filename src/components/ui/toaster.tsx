import { Toaster } from 'sonner'
import { useTheme } from '@/features/theme/ThemeProvider'

export function GateaToaster() { const { theme } = useTheme(); return <Toaster position="top-center" richColors theme={theme} closeButton /> }
