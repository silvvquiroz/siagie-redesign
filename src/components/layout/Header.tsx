import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Search, ChevronRight, HelpCircle, Bell, Settings } from 'lucide-react'
import type { BreadcrumbItem } from '../../types'

interface HeaderProps {
  title: string
  breadcrumb: BreadcrumbItem[]
  searchPlaceholder?: string
}

function Header({
  title,
  breadcrumb,
  searchPlaceholder = 'Buscar estudiantes, módulos o acciones...',
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-line px-8 py-3">
      <div className="flex items-center gap-4">
        <div className="min-w-0 shrink-0">
          <nav className="flex items-center gap-1.5 text-[0.75rem] text-muted-soft mb-2.5">
            {breadcrumb.map((crumb, index) => {
              const isLast = index === breadcrumb.length - 1
              return (
                <Fragment key={crumb.label}>
                  {crumb.to && !isLast ? (
                    <Link to={crumb.to} className="hover:text-brand">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      className={
                        isLast ? 'text-slate font-medium' : 'cursor-default'
                      }
                    >
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && <ChevronRight className="w-3 h-3" />}
                </Fragment>
              )
            })}
          </nav>
          <h1 className="text-[2rem] font-bold text-ink leading-none">{title}</h1>
        </div>

        <div className="flex-1 flex justify-end">
          <div className="relative w-full max-w-md">
            <Search className="w-[18px] h-[18px] text-muted-soft absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="w-full rounded-full border border-line-strong bg-field pl-11 pr-16 py-2.5 text-[0.875rem] text-ink placeholder:text-muted-soft focus:outline-hidden focus:border-brand-accent focus:ring-2 focus:ring-brand-soft transition"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[0.7rem] font-medium text-muted-soft border border-line-strong rounded-md px-1.5 py-0.5 bg-white">
              Ctrl K
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-2 text-[0.85rem] font-medium text-slate hover:border-brand-accent hover:text-brand transition"
          >
            <HelpCircle className="w-4 h-4" />
            Ayuda
          </button>
          <button
            type="button"
            aria-label="Notificaciones"
            className="relative w-9 h-9 rounded-full border border-line-strong flex items-center justify-center text-slate hover:border-brand-accent hover:text-brand transition"
          >
            <Bell className="w-[18px] h-[18px]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-warn ring-2 ring-white" />
          </button>
          <button
            type="button"
            aria-label="Configuración"
            className="w-9 h-9 rounded-full border border-line-strong flex items-center justify-center text-slate hover:border-brand-accent hover:text-brand transition"
          >
            <Settings className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
