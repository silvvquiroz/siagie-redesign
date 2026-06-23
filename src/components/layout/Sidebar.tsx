import { NavLink } from 'react-router-dom'
import { ChevronsUpDown, LogOut } from 'lucide-react'
import { institution, navGroups } from '../../data/adminData'

function Sidebar() {
  return (
    <aside className="w-[270px] shrink-0 bg-white border-r border-line flex flex-col fixed inset-y-0 left-0 z-20">
      {/* Brand + institution switcher */}
      <div className="p-4 border-b border-line">
        <div className="flex items-center justify-center mb-3 h-[26px]">
          <img
            src="/SIAGIE_logo.png"
            alt="SIAGIE"
            className="h-[26px] w-auto"
            decoding="async"
          />
        </div>
        <button
          type="button"
          className="w-full text-left rounded-xl border border-line-strong bg-field hover:border-brand-accent px-3 py-2.5 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              <p className="text-[0.95rem] font-bold text-ink leading-tight truncate">
                {institution.shortName}
              </p>
              <p className="text-[0.8rem] text-muted truncate">
                {institution.level}
              </p>
            </div>
            <ChevronsUpDown className="w-4 h-4 text-muted group-hover:text-brand shrink-0" />
          </div>
        </button>
        <p className="text-[0.7rem] text-muted-soft mt-1.5 px-0.5">
          Cambiar institución / nivel
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto siagie-scroll px-3 py-4 space-y-5">
        {navGroups.map((group) => (
          <div key={group.id}>
            <p className="px-3 mb-2 text-[0.7rem] font-semibold tracking-[0.08em] text-muted-soft uppercase">
              {group.title}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        isActive
                          ? 'relative flex items-center gap-3 px-3 py-2 rounded-lg text-[0.9375rem] font-semibold bg-brand-soft text-brand'
                          : 'flex items-center gap-3 px-3 py-2 rounded-lg text-[0.9375rem] text-slate hover:bg-brand-faint hover:text-brand transition-colors'
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-full bg-brand" />
                          )}
                          <Icon className="w-[18px] h-[18px]" />
                          {item.label}
                        </>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div className="p-3 border-t border-line">
        <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-canvas transition-colors">
          <div className="w-9 h-9 rounded-full bg-brand-soft text-brand flex items-center justify-center text-[0.8rem] font-bold shrink-0">
            {institution.userInitials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[0.85rem] font-semibold text-ink truncate">
              {institution.userName}
            </p>
            <p className="text-[0.72rem] text-muted">{institution.userRole}</p>
          </div>
          <button
            type="button"
            aria-label="Cerrar sesión"
            className="text-muted-soft hover:text-danger"
          >
            <LogOut className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
