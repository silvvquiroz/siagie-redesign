import { useState } from 'react'
import {
  IdCard,
  UserRound,
  Contact,
  Layers,
  Search,
  Lock,
  Check,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Save,
  X,
} from 'lucide-react'
import Card from '../ui/Card'
import CardHeader from '../ui/CardHeader'
import HelpPanel from '../ui/HelpPanel'
import ProcesoStepper from './ProcesoStepper'
import {
  FieldShell,
  TextField,
  SelectField,
  ReadOnlyValue,
} from '../ui/FormField'
import { studentInfo, gradoOptions, seccionOptions } from '../../data/matriculaData'

function MatriculaIndividual() {
  const [showToast, setShowToast] = useState(true)

  return (
    <div className="flex gap-7 items-start">
      <ProcesoStepper />

      <div className="flex-1 min-w-0 space-y-6">
        <HelpPanel title="¿Cómo registrar una matrícula individual?">
          Ingresa el DNI del estudiante para validar su identidad con RENIEC,
          revisa la información y completa los datos del apoderado, grado y
          sección. Los campos con{' '}
          <span className="text-danger font-semibold">*</span> son obligatorios.
        </HelpPanel>

        {/* Paso 1 — Búsqueda por DNI */}
        <Card className="p-7">
          <CardHeader icon={IdCard} title="Paso 1 · Búsqueda por DNI" className="mb-5" />
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <TextField
              label="DNI del estudiante"
              required
              defaultValue="77123456"
              className="flex-1 max-w-md"
            />
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-[0.875rem] font-semibold px-6 py-3 transition shadow-sm"
            >
              <Search className="w-[18px] h-[18px]" />
              Consultar RENIEC
            </button>
          </div>
        </Card>

        {/* Información del estudiante */}
        <Card className="p-7">
          <CardHeader icon={UserRound} title="Información del estudiante" className="mb-1" />
          <p className="text-[0.8rem] text-muted-soft mb-6 ml-7">datos de RENIEC</p>

          <div className="flex flex-col md:flex-row gap-7">
            <div className="flex md:flex-col items-center gap-3 shrink-0">
              <div className="w-14 h-14 rounded-full bg-brand-soft text-brand flex items-center justify-center text-[1.1rem] font-bold">
                {studentInfo.initials}
              </div>
              <span className="inline-flex items-center gap-1 text-[0.7rem] font-medium text-muted bg-canvas border border-line rounded-full px-2.5 py-1">
                <Lock className="w-3 h-3" />
                Solo lectura
              </span>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5">
              {studentInfo.fields.map((field) => (
                <ReadOnlyValue
                  key={field.id}
                  label={field.label}
                  value={field.value}
                />
              ))}
            </div>
          </div>
          <p className="text-[0.75rem] text-muted-soft mt-6 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            Datos no editables · provienen de RENIEC.
          </p>
        </Card>

        {/* Datos del apoderado */}
        <Card className="p-7">
          <CardHeader icon={Contact} title="Datos del apoderado y contacto" className="mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <SelectField
              label="Tipo de apoderado"
              required
              options={['Madre', 'Padre', 'Tutor']}
            />
            <TextField label="DNI del apoderado" required defaultValue="73456789" />
            <TextField
              label="Nombre completo del apoderado"
              required
              defaultValue="García Rojas, Patricia Isabel"
              className="md:col-span-2"
            />
            <TextField label="Teléfono principal" required defaultValue="987 654 321" />
            <TextField label="Teléfono alternativo" placeholder="Opcional" />

            {/* Correo with validation error */}
            <FieldShell label="Correo electrónico">
              <input
                type="text"
                defaultValue="p.garcia@email.com"
                className="w-full rounded-lg border border-danger bg-[#fdf4f4] px-4 py-2.5 text-[0.9rem] text-ink focus:outline-hidden focus:ring-2 focus:ring-danger/20 transition"
              />
              <p className="text-[0.78rem] text-danger mt-1.5 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                Ingresa un correo electrónico válido.
              </p>
            </FieldShell>

            <TextField
              label="Dirección de domicilio"
              required
              defaultValue="Jr. Las Flores 234, Cañete"
              className="md:col-span-2"
            />
          </div>
        </Card>

        {/* Grado y sección */}
        <Card className="p-7">
          <CardHeader icon={Layers} title="Grado y sección" className="mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            <SelectField label="Grado a matricular" required options={gradoOptions} />
            <FieldShell label="Sección" required>
              <div className="relative">
                <select className="w-full appearance-none rounded-lg border border-line-strong bg-white px-4 py-2.5 pr-10 text-[0.9rem] text-ink focus:outline-hidden focus:border-brand-accent focus:ring-2 focus:ring-brand-soft transition">
                  {seccionOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-muted-soft absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              <p className="text-[0.78rem] text-[#2e7d32] mt-1.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Vacantes disponibles: 3 de 35
              </p>
            </FieldShell>
            <SelectField label="Tipo de matrícula" options={['Regular', 'Traslado']} />
            <TextField
              label="I.E. de procedencia"
              placeholder="Nombre de la I.E. anterior (si aplica)"
            />
            <FieldShell label="Observaciones" className="md:col-span-2">
              <textarea
                rows={3}
                placeholder="Información adicional relevante..."
                className="w-full rounded-lg border border-line-strong bg-white px-4 py-2.5 text-[0.9rem] text-ink placeholder:text-muted-soft focus:outline-hidden focus:border-brand-accent focus:ring-2 focus:ring-brand-soft transition resize-none"
              />
            </FieldShell>
          </div>
        </Card>

        {/* Action bar */}
        <Card className="p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-[0.875rem] font-semibold px-6 py-3 transition shadow-sm"
            >
              <Check className="w-[18px] h-[18px]" />
              Confirmar matrícula
            </button>
            <button
              type="button"
              className="rounded-lg border border-line-strong text-slate text-[0.875rem] font-medium px-6 py-3 hover:border-danger hover:text-danger transition"
            >
              Cancelar
            </button>
            <button
              type="button"
              className="text-[#356e95] text-[0.875rem] font-medium px-3 py-3 hover:underline"
            >
              Guardar borrador
            </button>
          </div>
          <p className="sm:ml-auto text-[0.78rem] text-muted-soft flex items-center gap-1.5">
            <Save className="w-3.5 h-3.5" />
            Tus datos se guardan automáticamente para evitar pérdidas.
          </p>
        </Card>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed top-5 right-6 z-50 flex items-center gap-3 rounded-xl bg-white border border-[#bfe0c2] shadow-lg px-4 py-3">
          <span className="w-8 h-8 rounded-full bg-[#e8f8ea] text-[#2e7d32] grid place-items-center shrink-0">
            <Check className="w-5 h-5" />
          </span>
          <p className="text-[0.875rem] font-semibold text-[#205723] leading-tight pr-2">
            Identidad verificada
          </p>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={() => setShowToast(false)}
            className="text-muted-soft hover:text-muted"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}

export default MatriculaIndividual
