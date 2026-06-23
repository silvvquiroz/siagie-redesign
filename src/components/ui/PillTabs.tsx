import type { TabItem } from '../../types'

interface PillTabsProps {
  tabs: TabItem[]
  activeTab: string
  onChange: (id: string) => void
}

/** Rounded pill tab bar used at the top of module pages. */
function PillTabs({ tabs, activeTab, onChange }: PillTabsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-6">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={
              isActive
                ? 'rounded-full bg-brand text-white text-[0.875rem] font-semibold px-5 py-2.5 shadow-sm'
                : 'rounded-full text-slate text-[0.875rem] font-medium px-5 py-2.5 hover:bg-brand-soft hover:text-brand transition'
            }
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}

export default PillTabs
