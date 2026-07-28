import { createFileRoute } from '@tanstack/react-router'
import { PublicPage } from '@/components/layout/PublicPage'
export const Route = createFileRoute('/')({ component: () => <PublicPage eyebrow="Gatea • Foundation" title="تعلم اللغة الإنجليزية مع أسامة مصطفى" description="الأساس الجديد لمنصة Gatea التعليمية: تجربة Premium، RTL، وضع فاتح وداكن، لغتان، ومصادقة قابلة للربط بقاعدة بيانات دائمة." /> })
