import { useState } from 'react'
import Header from '../components/layout/Header'
import PillTabs from '../components/ui/PillTabs'
import InsigniaCard from '../components/admin/InsigniaCard'
import DatosInstitucionCard from '../components/admin/DatosInstitucionCard'
import ContactoAdministrativoCard from '../components/admin/ContactoAdministrativoCard'
import SaveBar from '../components/admin/SaveBar'
import { adminTabs, contactFields as initialContactFields } from '../data/adminData'

function AdministracionIE() {
  const [activeTab, setActiveTab] = useState('info')
  const [contactFields, setContactFields] = useState(initialContactFields)

  const handleContactChange = (id: string, value: string) => {
    setContactFields((prev) =>
      prev.map((field) => (field.id === id ? { ...field, value } : field)),
    )
  }

  const handleReset = () => setContactFields(initialContactFields)

  return (
    <>
      <Header
        title="Administración IE"
        breadcrumb={[{ label: 'Inicio', to: '/inicio' }, { label: 'Administración IE' }]}
      />

      <main className="flex-1 px-8 py-7">
        <PillTabs tabs={adminTabs} activeTab={activeTab} onChange={setActiveTab} />

        <div className="max-w-[1040px] space-y-6">
          <InsigniaCard />
          <DatosInstitucionCard />
          <ContactoAdministrativoCard
            fields={contactFields}
            onChange={handleContactChange}
          />
          <SaveBar onCancel={handleReset} />
        </div>
      </main>
    </>
  )
}

export default AdministracionIE
