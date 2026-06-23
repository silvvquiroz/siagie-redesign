import {
  LayoutDashboard,
  Building2,
  Users,
  GraduationCap,
  ClipboardList,
  CalendarCheck,
  BookOpenCheck,
  Folder,
  Award,
  BarChart3,
} from 'lucide-react'
import type {
  NavGroup,
  TabItem,
  ReadOnlyField,
  ContactField,
  InstitutionInfo,
} from '../types'

export const institution: InstitutionInfo = {
  shortName: 'I.E. 20417',
  level: 'Nivel Secundaria',
  userInitials: 'QM',
  userName: 'Quiroz, Luis',
  userRole: 'Director',
}

export const navGroups: NavGroup[] = [
  {
    id: 'principal',
    title: 'Principal',
    items: [
      { id: 'inicio', label: 'Inicio', icon: LayoutDashboard, to: '/inicio' },
      {
        id: 'admin',
        label: 'Administración IE',
        icon: Building2,
        to: '/administracion',
      },
    ],
  },
  {
    id: 'gestion',
    title: 'Gestión',
    items: [
      { id: 'personal', label: 'Personal', icon: Users, to: '/personal' },
      {
        id: 'estudiantes',
        label: 'Estudiantes',
        icon: GraduationCap,
        to: '/estudiantes',
      },
      {
        id: 'matricula',
        label: 'Matrícula',
        icon: ClipboardList,
        to: '/matricula',
      },
      {
        id: 'asistencia',
        label: 'Asistencia',
        icon: CalendarCheck,
        to: '/asistencia',
      },
      {
        id: 'calificaciones',
        label: 'Calificaciones',
        icon: BookOpenCheck,
        to: '/calificaciones',
      },
    ],
  },
  {
    id: 'recursos',
    title: 'Recursos',
    items: [
      { id: 'materiales', label: 'Materiales', icon: Folder, to: '/materiales' },
      {
        id: 'certificado',
        label: 'Mi Certificado',
        icon: Award,
        to: '/certificado',
      },
      { id: 'reportes', label: 'Reportes', icon: BarChart3, to: '/reportes' },
    ],
  },
]

export const adminTabs: TabItem[] = [
  { id: 'info', label: 'Información institucional' },
  { id: 'anio', label: 'Configuración año escolar' },
  { id: 'talleres', label: 'Talleres' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'mensajes', label: 'Envío de mensajes' },
]

export const institutionFields: ReadOnlyField[] = [
  { id: 'codigo', label: 'Código modular', value: '0857433' },
  { id: 'dre', label: 'DRE', value: '1502 — DRE Lima Provincias' },
  {
    id: 'nombre',
    label: 'Nombre de la institución',
    value: 'I.E. 0 20147 ELADIO HURTADO VICENTE',
    colSpan: true,
  },
  { id: 'ugel', label: 'UGEL', value: '150201 — UGEL 08 Cañete' },
  { id: 'nivel', label: 'Nivel educativo', value: 'Secundaria' },
  {
    id: 'gestion',
    label: 'Gestión',
    value: 'Pública — Sector Educación',
    colSpan: true,
  },
]

export const contactFields: ContactField[] = [
  {
    id: 'director',
    label: 'Director',
    value: 'Quiroz Montoya, Luis Augusto',
    type: 'text',
    locked: true,
  },
  {
    id: 'resolucion',
    label: 'Resolución de la I.E.',
    value: 'R.D. N° 147-92',
    type: 'text',
  },
  {
    id: 'direccion',
    label: 'Dirección',
    value: 'Av. Bolognesi 234, Cañete',
    type: 'text',
    required: true,
    colSpan: true,
  },
  { id: 'telefono', label: 'Teléfono', value: '01-2842100', type: 'text' },
  {
    id: 'web',
    label: 'Página web',
    value: 'www.ie20147.edu.pe',
    type: 'text',
  },
  {
    id: 'genero',
    label: 'Género',
    value: 'Mixto',
    type: 'select',
    options: ['Mixto', 'Varones', 'Mujeres'],
  },
  {
    id: 'correo',
    label: 'Correo',
    value: 'contacto@ie20147.edu.pe',
    type: 'email',
  },
]

export const lastUpdated =
  'Última actualización: 12/03/2026 · 09:14 por Quiroz Montoya, Luis Augusto.'
