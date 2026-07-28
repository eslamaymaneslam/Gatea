import { createFileRoute } from '@tanstack/react-router'
import { ProtectedFoundationPage } from '@/components/layout/ProtectedFoundationPage'
export const Route = createFileRoute('/admin/$section')({ component: () => <ProtectedFoundationPage area="admin"/> })
