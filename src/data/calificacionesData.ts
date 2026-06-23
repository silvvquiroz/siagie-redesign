import type { TabItem, GradoGroup, InformeRow } from '../types'

export const calificacionesTabs: TabItem[] = [
  { id: 'subir', label: 'Subir calificaciones' },
  { id: 'informe', label: 'Informe de Progreso' },
  { id: 'reportes', label: 'Reportes de evaluación' },
]

export const disenoCurricularOptions = [
  'Currículo Nacional (CNEB)',
  'Diseño Curricular Nacional 2009',
]

export const periodoOptions = [
  '1er Bimestre',
  '2do Bimestre',
  '3er Bimestre',
  '4to Bimestre',
]

export const gradoOptions = ['3° Secundaria', '1° Secundaria', '2° Secundaria']
export const seccionOptions = ['A', 'B', 'C']

export const gradoGroups: GradoGroup[] = [
  {
    id: 'g1',
    grade: '1° Secundaria',
    sections: [
      { id: 'g1-a', label: 'Sección A', students: 28 },
      { id: 'g1-b', label: 'Sección B', students: 28 },
      { id: 'g1-c', label: 'Sección C', students: 28 },
    ],
  },
  {
    id: 'g2',
    grade: '2° Secundaria',
    sections: [
      { id: 'g2-a', label: 'Sección A', students: 27 },
      { id: 'g2-b', label: 'Sección B', students: 28 },
    ],
  },
  {
    id: 'g3',
    grade: '3° Secundaria',
    sections: [{ id: 'g3-a', label: 'Sección A', students: 30 }],
  },
]

/** Initially selected sections (matches the reference design). */
export const initialSelectedSections = ['g1-a', 'g2-b', 'g3-a']

export const informesGenerados: InformeRow[] = [
  { id: 'i1', grade: '1° Secundaria', section: 'A', students: 28, generatedAt: '10/05/2026 · 14:32' },
  { id: 'i2', grade: '2° Secundaria', section: 'B', students: 28, generatedAt: '10/05/2026 · 14:32' },
  { id: 'i3', grade: '3° Secundaria', section: 'A', students: 30, generatedAt: '10/05/2026 · 14:33' },
]
