import type { TabItem, NominaRow } from '../types'

export const matriculaTabs: TabItem[] = [
  { id: 'individual', label: 'Matrícula Individual' },
  { id: 'masiva', label: 'Matrícula Masiva' },
  { id: 'traslados', label: 'Traslados' },
  { id: 'nominas', label: 'Nóminas' },
  { id: 'reportes', label: 'Reportes' },
]

export interface StepItem {
  step: number
  label: string
  state: 'done' | 'current' | 'pending'
}

export const matriculaSteps: StepItem[] = [
  { step: 1, label: 'Búsqueda por DNI', state: 'done' },
  { step: 2, label: 'Validación', state: 'done' },
  { step: 3, label: 'Información del estudiante', state: 'current' },
  { step: 4, label: 'Datos del apoderado', state: 'pending' },
  { step: 5, label: 'Grado y sección', state: 'pending' },
]

export const studentInfo = {
  initials: 'AG',
  fields: [
    { id: 'ap-pat', label: 'Apellido paterno', value: 'García' },
    { id: 'ap-mat', label: 'Apellido materno', value: 'Torres' },
    { id: 'nombres', label: 'Nombres', value: 'Ana Lucía' },
    { id: 'nacimiento', label: 'Fecha de nacimiento', value: '15/06/2012' },
    { id: 'sexo', label: 'Sexo', value: 'Femenino' },
    { id: 'lugar', label: 'Lugar de nacimiento', value: 'Lima' },
  ],
}

export const nominasRows: NominaRow[] = [
  {
    id: 'n1',
    gradoSeccion: '3° A',
    nivel: 'Secundaria',
    responsable: 'Quiroz Montoya, L.A.',
    fechaCreacion: '12/03/2026',
    fechaAprobacion: '15/03/2026',
    status: 'aprobada',
  },
  {
    id: 'n2',
    gradoSeccion: '2° B',
    nivel: 'Secundaria',
    responsable: 'Quiroz Montoya, L.A.',
    fechaCreacion: '11/03/2026',
    fechaAprobacion: '14/03/2026',
    status: 'aprobada',
  },
  {
    id: 'n3',
    gradoSeccion: '1° A',
    nivel: 'Secundaria',
    responsable: 'Quiroz Montoya, L.A.',
    fechaCreacion: '07/03/2026',
    fechaAprobacion: '10/03/2026',
    status: 'revision',
  },
  {
    id: 'n4',
    gradoSeccion: '4° A',
    nivel: 'Secundaria',
    responsable: 'Quiroz Montoya, L.A.',
    fechaCreacion: '05/03/2026',
    fechaAprobacion: '08/03/2026',
    status: 'aprobada',
  },
]

export const gradoOptions = [
  '3° Secundaria',
  '1° Secundaria',
  '2° Secundaria',
  '4° Secundaria',
]
export const seccionOptions = ['A', 'B', 'C']
