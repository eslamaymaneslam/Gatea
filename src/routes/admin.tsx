import { createFileRoute } from '@tanstack/react-router'
import { ProtectedFoundationPage } from '@/components/layout/ProtectedFoundationPage'
export const Route = createFileRoute('/admin')({ component: () => <ProtectedFoundationPage area="admin"/> })
