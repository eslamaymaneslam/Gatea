import { createFileRoute } from '@tanstack/react-router'
import { PublicPage } from '@/components/layout/PublicPage'
export const Route = createFileRoute('/about')({ component: () => <PublicPage eyebrow="عن Gatea" title="منصة تعليمية مبنية للنمو" description="الهيكل الحالي هو Foundation فقط، ومصمم ليضيف قاعدة البيانات والمحتوى والطلاب والإدارة دون تكرار أو هدم الأنظمة الأساسية." /> })
