import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  id: string
  label: string
  icon: LucideIcon
  to: string
}

export interface NavGroup {
  id: string
  title: string
  items: NavItem[]
}

export interface ReadOnlyField {
  id: string
  label: string
  value: string
  colSpan?: boolean
}

export interface ContactField {
  id: string
  label: string
  value: string
  type: 'text' | 'email' | 'select'
  locked?: boolean
  required?: boolean
  colSpan?: boolean
  options?: string[]
}

export interface TabItem {
  id: string
  label: string
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface InstitutionInfo {
  shortName: string
  level: string
  userInitials: string
  userName: string
  userRole: string
}

export type NominaStatus = 'aprobada' | 'revision'

export interface NominaRow {
  id: string
  gradoSeccion: string
  nivel: string
  responsable: string
  fechaCreacion: string
  fechaAprobacion: string
  status: NominaStatus
}

export interface SeccionOption {
  id: string
  label: string
  students: number
}

export interface GradoGroup {
  id: string
  grade: string
  sections: SeccionOption[]
}

export interface InformeRow {
  id: string
  grade: string
  section: string
  students: number
  generatedAt: string
}
