import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import AdministracionIE from './pages/AdministracionIE'
import Matricula from './pages/Matricula'
import Calificaciones from './pages/Calificaciones'
import Placeholder from './pages/Placeholder'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/administracion" replace />} />
          <Route path="/administracion" element={<AdministracionIE />} />
          <Route path="/matricula" element={<Matricula />} />
          <Route path="/calificaciones" element={<Calificaciones />} />
          <Route path="/inicio" element={<Placeholder title="Inicio" />} />
          <Route path="/personal" element={<Placeholder title="Personal" />} />
          <Route path="/estudiantes" element={<Placeholder title="Estudiantes" />} />
          <Route path="/asistencia" element={<Placeholder title="Asistencia" />} />
          <Route path="/materiales" element={<Placeholder title="Materiales" />} />
          <Route path="/certificado" element={<Placeholder title="Mi Certificado" />} />
          <Route path="/reportes" element={<Placeholder title="Reportes" />} />
        </Route>
        <Route path="*" element={<Navigate to="/administracion" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
