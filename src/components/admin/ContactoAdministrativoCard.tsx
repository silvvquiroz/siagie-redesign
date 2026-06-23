import { Contact, Lock, ChevronDown } from 'lucide-react'
import Card from '../ui/Card'
import type { ContactField } from '../../types'

interface ContactoAdministrativoCardProps {
  fields: ContactField[]
  onChange: (id: string, value: string) => void
}

const inputClass =
  'w-full rounded-lg border border-line-strong bg-white px-4 py-2.5 text-[0.9rem] text-ink focus:outline-hidden focus:border-brand-accent focus:ring-2 focus:ring-brand-soft transition'

function ContactoAdministrativoCard({
  fields,
  onChange,
}: ContactoAdministrativoCardProps) {
  return (
    <Card className="p-7">
      <div className="flex items-center gap-2.5 mb-6">
        <Contact className="w-5 h-5 text-brand" />
        <h2 className="text-[1.25rem] font-semibold text-ink">
          Contacto administrativo
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
        {fields.map((field) => (
          <div key={field.id} className={field.colSpan ? 'md:col-span-2' : ''}>
            <label
              htmlFor={field.id}
              className={`block text-[0.875rem] font-medium mb-1.5 ${
                field.locked ? 'text-muted' : 'text-slate-strong'
              }`}
            >
              {field.label}
              {field.required && <span className="text-danger"> *</span>}
            </label>

            {field.locked ? (
              <div className="relative">
                <div className="rounded-lg border border-solid border-line-field bg-canvas px-4 py-2.5 pr-10 text-[0.9rem] text-slate-strong font-medium">
                  {field.value}
                </div>
                <Lock className="w-4 h-4 text-muted-soft absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            ) : field.type === 'select' ? (
              <div className="relative">
                <select
                  id={field.id}
                  value={field.value}
                  onChange={(e) => onChange(field.id, e.target.value)}
                  className={`${inputClass} appearance-none pr-10`}
                >
                  {field.options?.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-muted-soft absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            ) : (
              <input
                id={field.id}
                type={field.type === 'email' ? 'email' : 'text'}
                value={field.value}
                onChange={(e) => onChange(field.id, e.target.value)}
                className={inputClass}
              />
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}

export default ContactoAdministrativoCard
