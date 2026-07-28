import { createFileRoute } from '@tanstack/react-router'
import { PublicPage } from '@/components/layout/PublicPage'
export const Route = createFileRoute('/courses')({ component: () => <PublicPage eyebrow="الكورسات" title="مكان واحد لكل رحلتك التعليمية" description="واجهة الكورسات ستُربط بالمحتوى الحقيقي وقاعدة البيانات في الوحدات التالية. هنا نثبت بنية التنقل والتصميم فقط." /> })
