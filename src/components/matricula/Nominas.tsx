import { FileText, FileOutput, Eye, Files, Download } from 'lucide-react'
import Card from '../ui/Card'
import CardHeader from '../ui/CardHeader'
import HelpPanel from '../ui/HelpPanel'
import StatusBadge from '../ui/StatusBadge'
import { SelectField, TextField } from '../ui/FormField'
import { nominasRows } from '../../data/matriculaData'

function Nominas() {
  return (
    <div className="space-y-6">
      <HelpPanel title="Genera la nómina oficial de matrícula MINEDU">
        Selecciona el grado y la sección, indica el responsable de la matrícula y
        los datos de la R.D. Institucional para emitir la nómina oficial en
        formato PDF MINEDU. Los campos con{' '}
        <span className="text-danger font-semibold">*</span> son obligatorios.
      </HelpPanel>

      {/* Generador */}
      <Card className="p-7">
        <CardHeader icon={FileText} title="Generar nómina de matrícula" className="mb-6" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          <div className="space-y-5">
            <SelectField
              label="Grado"
              required
              options={['3° Secundaria', '1° Secundaria', '2° Secundaria', '4° Secundaria']}
            />
            <SelectField label="Sección" required options={['A', 'B', 'C']} />
            <SelectField
              label="Formato"
              options={['Nómina de Matrícula', 'Nómina Adicional']}
            />
          </div>

          <div className="space-y-5">
            <TextField
              label="Responsable de la matrícula"
              required
              defaultValue="Quiroz Montoya, Luis Augusto"
            />
            <TextField
              label="R.D. Institucional"
              required
              placeholder="Ej: R.D. N° 023-2026-IE"
            />
            <TextField label="Fecha de aprobación" required defaultValue="15/03/2026" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-line">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-[0.875rem] font-semibold px-6 py-3 transition shadow-sm"
          >
            <FileOutput className="w-[18px] h-[18px]" />
            Generar nómina
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-line-strong text-slate text-[0.875rem] font-medium px-6 py-3 hover:border-brand-accent hover:text-brand transition"
          >
            <Eye className="w-[18px] h-[18px]" />
            Vista previa
          </button>
        </div>
      </Card>

      {/* Tabla de nóminas */}
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-7 py-5 border-b border-line">
          <CardHeader icon={Files} title="Nóminas generadas" />
          <span className="text-[0.78rem] font-medium text-muted bg-canvas border border-line rounded-full px-3 py-1">
            {nominasRows.length} documentos
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[0.7rem] font-semibold tracking-[0.05em] text-muted-soft uppercase bg-field">
                <th className="px-7 py-3 font-semibold">Grado / Sección</th>
                <th className="px-4 py-3 font-semibold">Responsable</th>
                <th className="px-4 py-3 font-semibold">Fecha de creación</th>
                <th className="px-4 py-3 font-semibold">Fecha aprobación</th>
                <th className="px-4 py-3 font-semibold">Estado</th>
                <th className="px-7 py-3 font-semibold text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="text-[0.875rem] text-slate-strong">
              {nominasRows.map((row) => (
                <tr
                  key={row.id}
                  className="border-t border-line odd:bg-white even:bg-field hover:bg-brand-faint transition-colors"
                >
                  <td className="px-7 py-4 font-semibold text-ink">
                    {row.gradoSeccion}{' '}
                    <span className="text-muted-soft font-normal">— {row.nivel}</span>
                  </td>
                  <td className="px-4 py-4">{row.responsable}</td>
                  <td className="px-4 py-4">{row.fechaCreacion}</td>
                  <td className="px-4 py-4">{row.fechaAprobacion}</td>
                  <td className="px-4 py-4">
                    {row.status === 'aprobada' ? (
                      <StatusBadge variant="success" label="Aprobada" />
                    ) : (
                      <StatusBadge variant="warning" label="En revisión" />
                    )}
                  </td>
                  <td className="px-7 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-lg border border-line-strong text-slate text-[0.78rem] font-medium px-3 py-1.5 hover:border-brand-accent hover:text-brand transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Descargar
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-lg border border-line-strong text-slate text-[0.78rem] font-medium px-3 py-1.5 hover:border-brand-accent hover:text-brand transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Ver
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

export default Nominas
