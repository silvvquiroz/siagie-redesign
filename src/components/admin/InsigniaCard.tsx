import { Image, Upload, Trash2, Info } from 'lucide-react'
import Card from '../ui/Card'

function InsigniaCard() {
  return (
    <Card className="p-7">
      <div className="flex items-center gap-2.5 mb-6">
        <Image className="w-5 h-5 text-brand" />
        <h2 className="text-[1.25rem] font-semibold text-ink">
          Insignia de la institución educativa
        </h2>
      </div>
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <div className="w-32 h-32 rounded-xl border-2 border-dashed border-[#d3dcd5] bg-field flex flex-col items-center justify-center gap-2 shrink-0">
          <Image className="w-8 h-8 text-[#bcc4c0]" />
          <span className="text-[0.75rem] text-muted-soft">Sin insignia</span>
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-brand text-brand hover:bg-brand-soft text-[0.875rem] font-semibold px-5 py-2.5 transition"
            >
              <Upload className="w-[18px] h-[18px]" />
              Subir imagen
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg text-muted hover:text-danger text-[0.875rem] font-medium px-3 py-2.5 transition"
            >
              <Trash2 className="w-[18px] h-[18px]" />
              Eliminar
            </button>
          </div>
          <p className="text-[0.8125rem] text-muted-soft leading-relaxed flex items-start gap-2">
            <Info className="w-4 h-4 mt-0.5 shrink-0" />
            <span>
              PNG o JPG · Máx. 2 MB · Recomendado 200×200 px · Aparece en
              libretas, certificados y cabeceras.
            </span>
          </p>
        </div>
      </div>
    </Card>
  )
}

export default InsigniaCard
