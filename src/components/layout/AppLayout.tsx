import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

/** Shell shared by every page: fixed sidebar + scrollable content column. */
function AppLayout() {
  return (
    <div className="flex min-h-screen w-full bg-canvas text-ink font-sans">
      <Sidebar />
      <div className="flex-1 ml-[270px] min-w-0 flex flex-col">
        <Outlet />
      </div>
    </div>
  )
}

export default AppLayout
