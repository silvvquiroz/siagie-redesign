import { useState } from 'react'
import Header from '../components/layout/Header'
import PillTabs from '../components/ui/PillTabs'
import EmptyTab from '../components/ui/EmptyTab'
import SubirCalificaciones from '../components/calificaciones/SubirCalificaciones'
import InformeProgreso from '../components/calificaciones/InformeProgreso'
import { calificacionesTabs } from '../data/calificacionesData'

function Calificaciones() {
  const [activeTab, setActiveTab] = useState('subir')

  const activeLabel =
    calificacionesTabs.find((t) => t.id === activeTab)?.label ?? 'Calificaciones'

  return (
    <>
      <Header
        title="Calificaciones"
        breadcrumb={[
          { label: 'Inicio', to: '/inicio' },
          { label: 'Calificaciones', to: '/calificaciones' },
          { label: activeLabel },
        ]}
        searchPlaceholder="Buscar áreas, secciones o acciones..."
      />

      <main className="flex-1 px-8 py-7">
        <PillTabs
          tabs={calificacionesTabs}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === 'subir' && <SubirCalificaciones />}
        {activeTab === 'informe' && <InformeProgreso />}
        {activeTab === 'reportes' && <EmptyTab title="Reportes de evaluación" />}
      </main>
    </>
  )
}

export default Calificaciones
