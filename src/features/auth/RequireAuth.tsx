import type { ReactNode } from 'react'
import { Navigate } from '@tanstack/react-router'
import { useAuth } from '@/features/auth/AuthProvider'
import { LoadingScreen } from '@/components/ui/loading'

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingScreen label="جاري التحقق من الجلسة" />
  if (!user) return <Navigate to="/auth/login" />
  return children
}
