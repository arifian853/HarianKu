export type TaskPriority = 'Tinggi' | 'Sedang' | 'Rendah'

export type Task = {
  id: string
  title: string
  description?: string
  priority: TaskPriority
}

export type PriorityFilter = 'Semua' | TaskPriority

export const PRIORITY_OPTIONS: ReadonlyArray<{
  value: TaskPriority
  label: string
  hint: string
  badgeVariant: 'high' | 'medium' | 'low'
  stripClass: string
  dotClass: string
  weight: number
}> = [
  {
    value: 'Tinggi',
    label: 'Tinggi',
    hint: 'Perlu dikerjakan segera',
    badgeVariant: 'high',
    stripClass: 'bg-[#C84B31]',
    dotClass: 'bg-[#C84B31]',
    weight: 3,
  },
  {
    value: 'Sedang',
    label: 'Sedang',
    hint: 'Penting untuk hari ini',
    badgeVariant: 'medium',
    stripClass: 'bg-[#C78A17]',
    dotClass: 'bg-[#C78A17]',
    weight: 2,
  },
  {
    value: 'Rendah',
    label: 'Rendah',
    hint: 'Bisa dilakukan santai',
    badgeVariant: 'low',
    stripClass: 'bg-[#4E966B]',
    dotClass: 'bg-[#4E966B]',
    weight: 1,
  },
]

export function isValidPriority(value: unknown): value is TaskPriority {
  return value === 'Tinggi' || value === 'Sedang' || value === 'Rendah'
}

export function getPriorityMeta(priority: string) {
  return (
    PRIORITY_OPTIONS.find((item) => item.value === priority) ??
    PRIORITY_OPTIONS[1]
  )
}
