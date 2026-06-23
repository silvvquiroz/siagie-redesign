import { useState } from 'react'
import Header from '../components/layout/Header'
import PillTabs from '../components/ui/PillTabs'
import EmptyTab from '../components/ui/EmptyTab'
import MatriculaIndividual from '../components/matricula/MatriculaIndividual'
import Nominas from '../components/matricula/Nominas'
import { matriculaTabs } from '../data/matriculaData'

function Matricula() {
  const [activeTab, setActiveTab] = useState('individual')

  const activeLabel =
    matriculaTabs.find((t) => t.id === activeTab)?.label ?? 'Matrícula'

  return (
    <>
      <Header
        title="Matrícula"
        breadcrumb={[
          { label: 'Inicio', to: '/inicio' },
          { label: 'Matrícula', to: '/matricula' },
          { label: activeLabel },
        ]}
      />

      <main className="flex-1 px-8 py-7">
        <PillTabs tabs={matriculaTabs} activeTab={activeTab} onChange={setActiveTab} />

        {activeTab === 'individual' && <MatriculaIndividual />}
        {activeTab === 'nominas' && <Nominas />}
        {activeTab === 'masiva' && <EmptyTab title="Matrícula Masiva" />}
        {activeTab === 'traslados' && <EmptyTab title="Traslados" />}
        {activeTab === 'reportes' && <EmptyTab title="Reportes de Matrícula" />}
      </main>
    </>
  )
}

export default Matricula
