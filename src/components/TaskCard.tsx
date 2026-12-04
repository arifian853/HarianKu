import { ArrowDown, ArrowUp, Minus, Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getPriorityMeta, type Task, type TaskPriority } from '@/types/task'

type TaskCardProps = {
  task: Task
  onEdit: (task: Task) => void
  onRequestDelete: (task: Task) => void
}

function PriorityIcon({ priority }: { priority: TaskPriority }) {
  if (priority === 'Tinggi') {
    return <ArrowUp className="size-3" aria-hidden="true" />
  }
  if (priority === 'Rendah') {
    return <ArrowDown className="size-3" aria-hidden="true" />
  }
  return <Minus className="size-3" aria-hidden="true" />
}

export function TaskCard({ task, onEdit, onRequestDelete }: TaskCardProps) {
  const priorityMeta = getPriorityMeta(task.priority)

  return (
    <Card className="group relative overflow-hidden transition-all duration-150 hover:border-[#6DB489] hover:shadow-[0_6px_20px_rgba(10,46,54,0.08)]">
      <div
        className={`absolute inset-y-0 left-0 w-1.5 ${priorityMeta.stripClass}`}
        aria-hidden="true"
      />
      <div className="flex flex-col gap-3 p-4 pl-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:p-5 sm:pl-6">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={priorityMeta.badgeVariant}>
              <PriorityIcon priority={priorityMeta.value} />
              <span>Prioritas {priorityMeta.label}</span>
            </Badge>
          </div>

          <h3 className="font-display text-lg font-semibold leading-snug text-foreground break-words">
            {task.title}
          </h3>

          {task.description ? (
            <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground break-words">
              {task.description}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2 border-t border-border/50 pt-3 sm:border-t-0 sm:pt-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(task)}
            aria-label={`Edit kegiatan ${task.title}`}
            className="flex-1 sm:flex-initial"
          >
            <Pencil className="size-3.5" aria-hidden="true" />
            <span>Edit</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRequestDelete(task)}
            aria-label={`Hapus kegiatan ${task.title}`}
            className="flex-1 text-[#8C2D19] hover:bg-[#FDECE8] hover:text-[#7A2010] sm:flex-initial"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
            <span>Hapus</span>
          </Button>
        </div>
      </div>
    </Card>
  )
}
