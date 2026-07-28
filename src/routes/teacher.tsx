import { createFileRoute } from '@tanstack/react-router'
import { PublicPage } from '@/components/layout/PublicPage'
export const Route = createFileRoute('/teacher')({ component: () => <PublicPage eyebrow="الأستاذ" title="أسامة مصطفى" description="صفحة تعريفية قابلة للتوسع لعرض الخبرة والإنجازات والكورسات، مع الحفاظ على هوية الأستاذ وصورته دون تشويه." /> })
