import { createFileRoute } from '@tanstack/react-router'
import { ProtectedFoundationPage } from '@/components/layout/ProtectedFoundationPage'
export const Route = createFileRoute('/student/courses')({ component: () => <ProtectedFoundationPage area="student"/> })
