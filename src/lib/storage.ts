import { isValidPriority, type Task } from '@/types/task'

export const STORAGE_KEY = 'harianku_tasks_v1'

export function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function loadTasks(): Task[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.reduce<Task[]>((acc, item) => {
      if (!item || typeof item !== 'object') {
        return acc
      }

      const candidate = item as Record<string, unknown>
      const id = typeof candidate.id === 'string' && candidate.id.trim() ? candidate.id : createTaskId()
      const title = typeof candidate.title === 'string' ? candidate.title.trim() : ''

      if (!title) {
        return acc
      }

      const description =
        typeof candidate.description === 'string' && candidate.description.trim()
          ? candidate.description.trim()
          : undefined

      const priority = isValidPriority(candidate.priority) ? candidate.priority : 'Sedang'

      acc.push({
        id,
        title,
        ...(description ? { description } : {}),
        priority,
      })
      return acc
    }, [])
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Ignore storage quota or private mode write errors gracefully
  }
}
