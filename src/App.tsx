import * as React from 'react'
import {
  ArrowDownWideNarrow,
  CalendarDays,
  CheckCircle2,
  ListTodo,
  NotebookPen,
  Plus,
} from 'lucide-react'
import { DeleteTaskDialog } from '@/components/DeleteTaskDialog'
import { TaskCard } from '@/components/TaskCard'
import { TaskFormDialog, type TaskFormValues } from '@/components/TaskFormDialog'
import { Button } from '@/components/ui/button'
import { createTaskId, loadTasks, saveTasks } from '@/lib/storage'
import { cn } from '@/lib/utils'
import {
  getPriorityMeta,
  PRIORITY_OPTIONS,
  type PriorityFilter,
  type Task,
} from '@/types/task'

type SortMode = 'newest' | 'priority'

function formatTodayIndonesian(): string {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function App() {
  const [tasks, setTasks] = React.useState<Task[]>(() => loadTasks())
  const [activeFilter, setActiveFilter] = React.useState<PriorityFilter>('Semua')
  const [sortMode, setSortMode] = React.useState<SortMode>('newest')
  const [isFormOpen, setIsFormOpen] = React.useState(false)
  const [editingTask, setEditingTask] = React.useState<Task | null>(null)
  const [taskToDelete, setTaskToDelete] = React.useState<Task | null>(null)
  const [statusMessage, setStatusMessage] = React.useState('')

  React.useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const todayLabel = React.useMemo(() => formatTodayIndonesian(), [])

  const priorityCounts = React.useMemo(() => {
    const counts = {
      Semua: tasks.length,
      Tinggi: 0,
      Sedang: 0,
      Rendah: 0,
    }
    for (const task of tasks) {
      counts[task.priority] += 1
    }
    return counts
  }, [tasks])

  const visibleTasks = React.useMemo(() => {
    const filtered =
      activeFilter === 'Semua'
        ? tasks
        : tasks.filter((task) => task.priority === activeFilter)

    if (sortMode === 'priority') {
      return [...filtered].sort(
        (a, b) => getPriorityMeta(b.priority).weight - getPriorityMeta(a.priority).weight,
      )
    }

    return filtered
  }, [tasks, activeFilter, sortMode])

  function handleOpenCreate() {
    setEditingTask(null)
    setIsFormOpen(true)
  }

  function handleOpenEdit(task: Task) {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  function handleFormOpenChange(open: boolean) {
    setIsFormOpen(open)
    if (!open) {
      setEditingTask(null)
    }
  }

  function handleFormSubmit(values: TaskFormValues) {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((item) =>
          item.id === editingTask.id
            ? {
                id: item.id,
                title: values.title,
                ...(values.description ? { description: values.description } : {}),
                priority: values.priority,
              }
            : item,
        ),
      )
      setStatusMessage(`Kegiatan "${values.title}" berhasil diperbarui.`)
      return
    }

    const newTask: Task = {
      id: createTaskId(),
      title: values.title,
      ...(values.description ? { description: values.description } : {}),
      priority: values.priority,
    }
    setTasks((prev) => [newTask, ...prev])
    if (activeFilter !== 'Semua' && activeFilter !== newTask.priority) {
      setActiveFilter('Semua')
    }
    setStatusMessage(`Kegiatan "${values.title}" berhasil ditambahkan.`)
  }

  function handleConfirmDelete() {
    if (!taskToDelete) {
      return
    }
    const deletedTitle = taskToDelete.title
    setTasks((prev) => prev.filter((item) => item.id !== taskToDelete.id))
    setTaskToDelete(null)
    setStatusMessage(`Kegiatan "${deletedTitle}" telah dihapus.`)
  }

  const filterTabs: ReadonlyArray<{ value: PriorityFilter; label: string }> = [
    { value: 'Semua', label: 'Semua' },
    ...PRIORITY_OPTIONS.map((option) => ({
      value: option.value as PriorityFilter,
      label: option.label,
    })),
  ]

  return (
    <div className="min-h-dvh flex flex-col">
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </div>

      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10">
        {/* Editorial Header */}
        <header className="relative overflow-hidden rounded-2xl border border-[#8CC6A0] bg-[#B3DEC1]/65 p-5 shadow-[0_8px_30px_rgba(10,46,54,0.06)] sm:p-7">
          <div className="paper-dots pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0A2E36]/15 bg-[#E5FCF5]/90 px-3 py-1 text-xs font-semibold text-foreground">
                <CalendarDays className="size-3.5 text-foreground" aria-hidden="true" />
                <span>{todayLabel}</span>
              </div>

              <div>
                <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  HarianKu
                </h1>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-[#18444D] sm:text-base">
                  Catatan kegiatan harian yang rapi, tenang, dan selalu siap setiap kali Anda membuka browser.
                </p>
              </div>
            </div>

            <Button
              size="lg"
              onClick={handleOpenCreate}
              className="w-full sm:w-auto"
            >
              <Plus className="size-4" aria-hidden="true" />
              <span>Tambah Kegiatan</span>
            </Button>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="mt-6 flex-1 space-y-5 sm:mt-8">
          {/* Controls: Section Heading, Priority Filters & Sort */}
          <section aria-label="Ringkasan dan filter kegiatan" className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ListTodo className="size-5 text-foreground" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Daftar Kegiatan
                </h2>
                <span
                  className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#B3DEC1] px-2 text-xs font-bold tabular-nums text-foreground"
                  aria-label={`Total ${tasks.length} kegiatan`}
                >
                  {tasks.length}
                </span>
              </div>

              {tasks.length > 1 ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setSortMode((prev) => (prev === 'newest' ? 'priority' : 'newest'))
                  }
                  className="text-xs font-semibold text-muted-foreground hover:text-foreground"
                >
                  <ArrowDownWideNarrow className="size-3.5" aria-hidden="true" />
                  <span>
                    Urutkan: {sortMode === 'newest' ? 'Terbaru' : 'Prioritas'}
                  </span>
                </Button>
              ) : null}
            </div>

            <div
              role="group"
              aria-label="Filter berdasarkan prioritas"
              className="flex flex-wrap items-center gap-2"
            >
              {filterTabs.map((tab) => {
                const isSelected = activeFilter === tab.value
                const count = priorityCounts[tab.value]
                return (
                  <button
                    key={tab.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(tab.value)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                      isSelected
                        ? 'border-primary bg-primary text-primary-foreground shadow-2xs'
                        : 'border-border bg-card text-foreground hover:bg-[#B3DEC1]/60',
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        'inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums',
                        isSelected
                          ? 'bg-[#E5FCF5]/20 text-[#E5FCF5]'
                          : 'bg-[#E5FCF5] text-foreground',
                      )}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Task List / Empty States */}
          <section aria-label="Isi daftar kegiatan">
            {tasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#85C09A] bg-card/85 px-6 py-14 text-center">
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#B3DEC1] text-foreground shadow-2xs">
                  <NotebookPen className="size-7" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  Belum ada kegiatan tercatat
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Mulai hari Anda dengan mencatat kegiatan pertama beserta prioritasnya agar fokus tetap terjaga.
                </p>
                <Button onClick={handleOpenCreate} className="mt-6">
                  <Plus className="size-4" aria-hidden="true" />
                  <span>Tambah Kegiatan</span>
                </Button>
              </div>
            ) : visibleTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#85C09A] bg-card/85 px-6 py-12 text-center">
                <p className="font-display text-lg font-semibold text-foreground">
                  Tidak ada kegiatan dengan prioritas {activeFilter}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Pilih filter lain atau tampilkan seluruh kegiatan Anda.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveFilter('Semua')}
                  className="mt-4"
                >
                  Tampilkan Semua Kegiatan
                </Button>
              </div>
            ) : (
              <ul className="space-y-3" aria-label="Daftar kegiatan harian">
                {visibleTasks.map((task) => (
                  <li key={task.id}>
                    <TaskCard
                      task={task}
                      onEdit={handleOpenEdit}
                      onRequestDelete={setTaskToDelete}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-10 border-t border-border/60 pt-5 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="size-3.5 text-[#2C7A52]" aria-hidden="true" />
              Data tersimpan otomatis di browser Anda
            </span>
            <span>HarianKu — Pengelola Kegiatan Harian</span>
          </div>
        </footer>
      </div>

      {/* Create / Edit Modal */}
      <TaskFormDialog
        open={isFormOpen}
        onOpenChange={handleFormOpenChange}
        initialTask={editingTask}
        onSubmit={handleFormSubmit}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteTaskDialog
        task={taskToDelete}
        onOpenChange={(open) => {
          if (!open) {
            setTaskToDelete(null)
          }
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}

export default App
