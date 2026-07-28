import { createFileRoute } from '@tanstack/react-router'
import { PublicPage } from '@/components/layout/PublicPage'
export const Route = createFileRoute('/policies')({ component: () => <PublicPage eyebrow="السياسات" title="الخصوصية والأمان جزء من الأساس" description="سيتم إضافة سياسات المنصة التفصيلية مع بنية قاعدة البيانات والصلاحيات في Module 2. لا توجد مفاتيح سرية داخل الواجهة." /> })
