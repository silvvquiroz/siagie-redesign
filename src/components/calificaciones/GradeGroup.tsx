import { useState } from 'react'
import { GraduationCap, ChevronDown } from 'lucide-react'
import type { GradoGroup } from '../../types'

interface GradeGroupProps {
  group: GradoGroup
  selected: Set<string>
  onToggleSection: (id: string) => void
  onToggleGrade: (group: GradoGroup, selectAll: boolean) => void
}

function GradeGroup({
  group,
  selected,
  onToggleSection,
  onToggleGrade,
}: GradeGroupProps) {
  const [open, setOpen] = useState(true)
  const selectedCount = group.sections.filter((s) => selected.has(s.id)).length
  const allSelected = selectedCount === group.sections.length

  return (
    <div className="rounded-xl border border-[#e6ece7] bg-white overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-3.5 hover:bg-canvas">
        <input
          type="checkbox"
          checked={allSelected}
          onChange={() => onToggleGrade(group, !allSelected)}
          className="w-4 h-4 rounded border-[#cbd5cd] accent-[#2a632d]"
          aria-label={`Seleccionar todas las secciones de ${group.grade}`}
        />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
        >
          <span className="w-8 h-8 rounded-lg bg-brand-soft text-brand grid place-items-center shrink-0">
            <GraduationCap className="w-[18px] h-[18px]" />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[0.95rem] font-semibold text-ink">{group.grade}</p>
            <p className="text-[0.78rem] text-muted-soft">
              {group.sections.length}{' '}
              {group.sections.length === 1 ? 'sección' : 'secciones'} ·{' '}
              {group.sections.reduce((sum, s) => sum + s.students, 0)} estudiantes
            </p>
          </div>
          {selectedCount > 0 && (
            <span className="text-[0.72rem] font-medium text-brand bg-brand-soft rounded-full px-2.5 py-0.5">
              {selectedCount} seleccionada{selectedCount > 1 ? 's' : ''}
            </span>
          )}
          <ChevronDown
            className={`w-4 h-4 text-muted-soft transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {open && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 px-5 pb-5 pt-1">
          {group.sections.map((section) => {
            const isChecked = selected.has(section.id)
            return (
              <label
                key={section.id}
                className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 cursor-pointer border ${
                  isChecked
                    ? 'border-brand bg-brand-faint'
                    : 'border-line-strong bg-white hover:border-brand-accent'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggleSection(section.id)}
                  className="w-4 h-4 rounded border-[#cbd5cd] accent-[#2a632d]"
                />
                <span
                  className={`text-[0.875rem] ${
                    isChecked ? 'font-semibold text-ink' : 'font-medium text-ink'
                  }`}
                >
                  {section.label}
                </span>
                <span className="ml-auto text-[0.72rem] text-muted">
                  {section.students}
                </span>
              </label>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default GradeGroup
