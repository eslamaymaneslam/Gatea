import { createFileRoute } from '@tanstack/react-router'
import { AuthFoundationPage, AuthStatusCard } from '@/components/layout/AuthFoundationPage'
export const Route = createFileRoute('/auth/forgot-password')({ component: () => <><AuthFoundationPage mode="forgot"/><AuthStatusCard/></> })
