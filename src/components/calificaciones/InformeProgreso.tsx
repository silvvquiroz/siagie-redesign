import { useMemo, useState } from 'react'
import {
  SlidersHorizontal,
  ListChecks,
  CheckSquare,
  FileStack,
  X,
  Users,
  FolderCheck,
  FolderDown,
  Download,
} from 'lucide-react'
import Card from '../ui/Card'
import CardHeader from '../ui/CardHeader'
import HelpPanel from '../ui/HelpPanel'
import StatusBadge from '../ui/StatusBadge'
import { SelectField } from '../ui/FormField'
import GradeGroup from './GradeGroup'
import type { GradoGroup } from '../../types'
import {
  disenoCurricularOptions,
  periodoOptions,
  gradoGroups,
  initialSelectedSections,
  informesGenerados,
} from '../../data/calificacionesData'

const allSections = gradoGroups.flatMap((g) => g.sections)

function InformeProgreso() {
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(initialSelectedSections),
  )

  const toggleSection = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })

  const toggleGrade = (group: GradoGroup, selectAll: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev)
      group.sections.forEach((s) =>
        selectAll ? next.add(s.id) : next.delete(s.id),
      )
      return next
    })

  const clearSelection = () => setSelected(new Set())

  const totalStudents = useMemo(
    () =>
      allSections
        .filter((s) => selected.has(s.id))
        .reduce((sum, s) => sum + s.students, 0),
    [selected],
  )

  return (
    <div className="space-y-6 max-w-[1040px]">
      <HelpPanel title="¿Cómo generar el Informe de Progreso?" defaultOpen>
        Selecciona el{' '}
        <span className="font-semibold text-[#1f3a4b]">Diseño Curricular</span> y el{' '}
        <span className="font-semibold text-[#1f3a4b]">Período de Evaluación</span>.
        Luego marca los grados y secciones para los que deseas emitir el Informe de
        Progreso del Aprendizaje y genera todos los reportes con una sola acción. El
        sistema produce los PDF oficiales MINEDU con la escala literal{' '}
        <span className="font-semibold text-[#1f3a4b]">AD · A · B · C</span>.
      </HelpPanel>

      {/* Configuración */}
      <Card className="p-7">
        <CardHeader icon={SlidersHorizontal} title="Configuración del informe" className="mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          <SelectField label="Diseño Curricular" required options={disenoCurricularOptions} />
          <SelectField label="Período de Evaluación" required options={periodoOptions} />
        </div>
      </Card>

      {/* Selección de grados y secciones */}
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-7 py-5 border-b border-line">
          <div className="flex items-center gap-2.5">
            <ListChecks className="w-5 h-5 text-brand" />
            <div>
              <h2 className="text-[1.25rem] font-semibold text-ink leading-tight">
                Selecciona los grados y secciones
              </h2>
              <p className="text-[0.8rem] text-muted mt-0.5">
                Marca las secciones para las que deseas generar el informe. Se
                incluyen todos los estudiantes de cada sección.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-brand bg-brand-soft border border-[#bfe0c2] rounded-full px-3 py-1">
            <CheckSquare className="w-3.5 h-3.5" />
            {selected.size} seccion{selected.size === 1 ? '' : 'es'} seleccionada
            {selected.size === 1 ? '' : 's'}
          </span>
        </div>

        <div className="p-5 space-y-3 bg-field">
          {gradoGroups.map((group) => (
            <GradeGroup
              key={group.id}
              group={group}
              selected={selected}
              onToggleSection={toggleSection}
              onToggleGrade={toggleGrade}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 px-7 py-5 border-t border-line bg-white">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-[0.875rem] font-semibold px-6 py-3 transition shadow-sm"
          >
            <FileStack className="w-[18px] h-[18px]" />
            Generar informes ({selected.size} seccion
            {selected.size === 1 ? '' : 'es'})
          </button>
          <button
            type="button"
            onClick={clearSelection}
            className="flex items-center gap-2 rounded-lg border border-line-strong text-slate text-[0.875rem] font-medium px-5 py-3 hover:border-brand-accent hover:text-brand transition"
          >
            <X className="w-[18px] h-[18px]" />
            Limpiar selección
          </button>
          <p className="text-[0.8rem] text-muted-soft ml-auto flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            {totalStudents} estudiantes en total
          </p>
        </div>
      </Card>

      {/* Informes generados */}
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-7 py-5 border-b border-line">
          <div className="flex items-center gap-2.5">
            <FolderCheck className="w-5 h-5 text-brand" />
            <h2 className="text-[1.25rem] font-semibold text-ink">Informes generados</h2>
            <span className="text-[0.72rem] font-semibold text-[#2e7d32] bg-[#e8f8ea] border border-[#bfe0c2] rounded-full px-2.5 py-1">
              {informesGenerados.length} listos
            </span>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-line-strong text-slate text-[0.82rem] font-medium px-4 py-2 hover:border-brand-accent hover:text-brand transition"
          >
            <FolderDown className="w-4 h-4" />
            Descargar todo (ZIP)
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[0.7rem] font-semibold tracking-[0.05em] text-muted-soft uppercase bg-field">
                <th className="px-7 py-3 font-semibold">Grado</th>
                <th className="px-4 py-3 font-semibold">Sección</th>
                <th className="px-4 py-3 font-semibold">Estudiantes</th>
                <th className="px-4 py-3 font-semibold">Fecha de generación</th>
                <th className="px-4 py-3 font-semibold">Estado</th>
                <th className="px-7 py-3 font-semibold text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="text-[0.875rem] text-slate-strong">
              {informesGenerados.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-line hover:bg-brand-faint transition-colors"
                >
                  <td className="px-7 py-4 font-semibold text-ink">{row.grade}</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center justify-center w-8 h-7 rounded-md bg-brand-soft text-brand text-[0.8rem] font-bold">
                      {row.section}
                    </span>
                  </td>
                  <td className="px-4 py-4 tabular-nums">{row.students}</td>
                  <td className="px-4 py-4">{row.generatedAt}</td>
                  <td className="px-4 py-4">
                    <StatusBadge variant="success" label="Generado" />
                  </td>
                  <td className="px-7 py-4">
                    <div className="flex items-center justify-end">
                      <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-[0.78rem] font-semibold px-3.5 py-1.5 transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Descargar PDF
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default InformeProgreso
