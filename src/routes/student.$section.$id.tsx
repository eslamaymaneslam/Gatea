import { createFileRoute } from '@tanstack/react-router'
import { ProtectedFoundationPage } from '@/components/layout/ProtectedFoundationPage'
export const Route = createFileRoute('/student/$section/$id')({ component: () => <ProtectedFoundationPage area="student"/> })
