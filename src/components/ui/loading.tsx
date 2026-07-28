import { LoaderCircle } from 'lucide-react'

export function LoadingScreen({ label = 'جاري التحميل' }: { label?: string }) { return <div className="grid min-h-[50vh] place-items-center p-8"><div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold shadow-sm dark:border-slate-800 dark:bg-slate-900"><LoaderCircle className="animate-spin text-blue-600" size={18}/>{label}</div></div> }
export function LoadingInline() { return <LoaderCircle className="animate-spin" size={18}/> }
