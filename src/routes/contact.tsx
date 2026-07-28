import { createFileRoute } from '@tanstack/react-router'
import { PublicPage } from '@/components/layout/PublicPage'
export const Route = createFileRoute('/contact')({ component: () => <PublicPage eyebrow="تواصل معنا" title="نحن هنا لمساعدتك" description="مسار التواصل جاهز ليُربط لاحقًا بمركز الدعم والرسائل وقاعدة البيانات دون استخدام بيانات وهمية كمصدر أساسي." /> })
