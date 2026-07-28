import { createFileRoute } from '@tanstack/react-router'
import { AuthFoundationPage, AuthStatusCard } from '@/components/layout/AuthFoundationPage'
export const Route = createFileRoute('/auth/login')({ component: () => <><AuthFoundationPage mode="login"/><AuthStatusCard/></> })
