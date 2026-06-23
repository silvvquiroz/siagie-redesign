import { useState } from 'react'
import type { ReactNode } from 'react'
import { Info, ChevronDown } from 'lucide-react'

interface HelpPanelProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}

/** Collapsible blue informational panel. */
function HelpPanel({ title, children, defaultOpen = false }: HelpPanelProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="rounded-xl border border-[#cfe0ea] bg-[#eef5f9]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center gap-3 px-4 py-3 cursor-pointer text-left"
      >
        <Info className="w-[18px] h-[18px] text-[#356e95] shrink-0" />
        <span className="text-[0.875rem] font-semibold text-[#1f3a4b] flex-1">
          {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#356e95] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 pl-[3.25rem] text-[0.875rem] text-[#3d5663] leading-relaxed">
          {children}
        </div>
      )}
    </div>
  )
}

export default HelpPanel
