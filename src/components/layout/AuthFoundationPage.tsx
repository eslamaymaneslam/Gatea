import { Link } from '@tanstack/react-router'
import { LockKeyhole, ShieldCheck } from 'lucide-react'
import { PublicPage } from '@/components/layout/PublicPage'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { isSupabaseConfigured } from '@/lib/supabase'

export function AuthFoundationPage({ mode }: { mode: 'login' | 'register' | 'forgot' }) {
  const titles = { login: 'تسجيل الدخول', register: 'إنشاء حساب طالب', forgot: 'استعادة كلمة المرور' }
  return <PublicPage eyebrow="Authentication Foundation" title={titles[mode]} description="أساس المصادقة متصل بـ Supabase Auth وقابل للتوسع. نماذج التسجيل والتحقق التفصيلية ستُنفذ في Module 4." />
}
export function AuthStatusCard() { return <Card className="mx-auto mt-8 max-w-xl"><div className="flex items-start gap-4"><div className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"><LockKeyhole/></div><div><h2 className="font-extrabold">حالة المصادقة</h2><p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">{isSupabaseConfigured ? 'Supabase جاهز للاتصال.' : 'أضف VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY في البيئة المحلية لتفعيل الاتصال.'}</p><div className="mt-4 flex flex-wrap gap-2"><Link to="/auth/register"><Button>إنشاء حساب</Button></Link><Link to="/auth/login"><Button variant="secondary">تسجيل الدخول</Button></Link></div></div></div><div className="mt-5 flex items-center gap-2 text-xs font-semibold text-slate-500"><ShieldCheck size={15} className="text-emerald-500"/> لا توجد service-role keys في الواجهة.</div></Card> }
