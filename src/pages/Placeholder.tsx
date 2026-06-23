import Header from '../components/layout/Header'
import EmptyTab from '../components/ui/EmptyTab'

interface PlaceholderProps {
  title: string
}

/** Generic page for sidebar destinations without a dedicated design yet. */
function Placeholder({ title }: PlaceholderProps) {
  return (
    <>
      <Header
        title={title}
        breadcrumb={[{ label: 'Inicio', to: '/inicio' }, { label: title }]}
      />
      <main className="flex-1 px-8 py-7">
        <div className="max-w-[1040px]">
          <EmptyTab title={title} />
        </div>
      </main>
    </>
  )
}

export default Placeholder
