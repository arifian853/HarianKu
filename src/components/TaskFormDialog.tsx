import * as React from 'react'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { PRIORITY_OPTIONS, type Task, type TaskPriority } from '@/types/task'

export type TaskFormValues = {
  title: string
  description?: string
  priority: TaskPriority
}

type TaskFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialTask: Task | null
  onSubmit: (values: TaskFormValues) => void
}

type TaskFormBodyProps = {
  initialTask: Task | null
  titleInputRef: React.RefObject<HTMLInputElement | null>
  onCancel: () => void
  onSubmit: (values: TaskFormValues) => void
}

function TaskFormBody({
  initialTask,
  titleInputRef,
  onCancel,
  onSubmit,
}: TaskFormBodyProps) {
  const isEditing = initialTask !== null
  const [title, setTitle] = React.useState(initialTask?.title ?? '')
  const [description, setDescription] = React.useState(initialTask?.description ?? '')
  const [priority, setPriority] = React.useState<TaskPriority>(
    initialTask?.priority ?? 'Sedang',
  )
  const [titleError, setTitleError] = React.useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setTitleError('Judul kegiatan wajib diisi.')
      titleInputRef.current?.focus()
      return
    }

    const trimmedDescription = description.trim()
    onSubmit({
      title: trimmedTitle,
      description: trimmedDescription || undefined,
      priority,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="space-y-2">
        <Label htmlFor="task-title">
          Judul Kegiatan{' '}
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        </Label>
        <Input
          ref={titleInputRef}
          id="task-title"
          name="title"
          type="text"
          autoComplete="off"
          maxLength={120}
          placeholder="Contoh: Merapikan meja kerja atau kirim laporan…"
          value={title}
          aria-required="true"
          aria-invalid={Boolean(titleError)}
          aria-describedby={titleError ? 'task-title-error' : undefined}
          onChange={(event) => {
            setTitle(event.target.value)
            if (titleError && event.target.value.trim()) {
              setTitleError('')
            }
          }}
        />
        {titleError ? (
          <p
            id="task-title-error"
            role="alert"
            className="flex items-center gap-1.5 text-xs font-medium text-destructive"
          >
            <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
            {titleError}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-2">
          <Label htmlFor="task-description">Deskripsi</Label>
          <span className="text-xs text-muted-foreground">Opsional</span>
        </div>
        <Textarea
          id="task-description"
          name="description"
          maxLength={400}
          placeholder="Tambahkan catatan singkat, lokasi, atau detail pendukung…"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="task-priority">Prioritas</Label>
        <Select
          value={priority}
          onValueChange={(value) => setPriority(value as TaskPriority)}
        >
          <SelectTrigger id="task-priority" aria-label="Pilih prioritas kegiatan">
            <SelectValue placeholder="Pilih prioritas" />
          </SelectTrigger>
          <SelectContent>
            {PRIORITY_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <span className="flex items-center gap-2">
                  <span
                    className={`size-2 rounded-full ${option.dotClass}`}
                    aria-hidden="true"
                  />
                  <span>{option.label}</span>
                  <span className="text-xs text-muted-foreground">
                    — {option.hint}
                  </span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <DialogFooter className="pt-2">
        <Button variant="outline" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit">
          {isEditing ? 'Simpan Perubahan' : 'Simpan Kegiatan'}
        </Button>
      </DialogFooter>
    </form>
  )
}

export function TaskFormDialog({
  open,
  onOpenChange,
  initialTask,
  onSubmit,
}: TaskFormDialogProps) {
  const isEditing = initialTask !== null
  const titleInputRef = React.useRef<HTMLInputElement>(null)
  const formKey = open ? `${initialTask?.id ?? 'new'}-open` : 'closed'

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          titleInputRef.current?.focus()
        }}
      >
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Edit Kegiatan' : 'Tambah Kegiatan Baru'}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Perbarui detail atau tingkat prioritas kegiatan Anda.'
              : 'Catat kegiatan harian Anda beserta prioritasnya agar mudah dipantau.'}
          </DialogDescription>
        </DialogHeader>

        <TaskFormBody
          key={formKey}
          initialTask={initialTask}
          titleInputRef={titleInputRef}
          onCancel={() => onOpenChange(false)}
          onSubmit={(values) => {
            onSubmit(values)
            onOpenChange(false)
          }}
        />
      </DialogContent>
    </Dialog>
  )
}
