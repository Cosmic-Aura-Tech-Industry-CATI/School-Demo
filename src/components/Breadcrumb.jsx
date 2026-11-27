import { Home, ChevronRight } from 'lucide-react'

export function Breadcrumb({ currentPage, onGoHome }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-xs font-semibold text-white max-w-full"
    >
      <button
        type="button"
        onClick={onGoHome}
        className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#f9d877] transition-colors cursor-pointer shrink-0"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </button>
      <ChevronRight className="w-3.5 h-3.5 text-[#f2c253] shrink-0" />
      <span className="text-[#f9d877] truncate">{currentPage}</span>
    </nav>
  )
}
