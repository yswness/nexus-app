"use client"

import { useState, useEffect } from "react"
import { Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Note, Task } from "@/lib/types"

interface TaskDialogProps {
  task: Task | null
  notes: Note[]
  onSave: (task: Omit<Task, "id" | "createdAt"> & { id?: string }) => void
  onCancel: () => void
  isNew?: boolean
}

export function TaskDialog({ task, notes, onSave, onCancel, isNew = false }: TaskDialogProps) {
  const [title, setTitle] = useState("")
  const [status, setStatus] = useState<Task["status"]>("todo")
  const [noteId, setNoteId] = useState<string>("")

  useEffect(() => {
    if (task) {
      setTitle(task.title)
      setStatus(task.status)
      setNoteId(task.noteId || "")
    } else {
      setTitle("")
      setStatus("todo")
      setNoteId("")
    }
  }, [task])

  const handleSave = () => {
    if (!title.trim()) return
    
    const selectedNote = notes.find((n) => n.id === noteId)
    onSave({
      id: task?.id,
      title: title.trim(),
      status,
      noteId: noteId || undefined,
      noteTitle: selectedNote?.title,
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg border border-border shadow-lg w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">{isNew ? "新建任务" : "编辑任务"}</h3>
          <Button variant="ghost" size="icon" onClick={onCancel}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">任务标题</label>
            <Input
              placeholder="输入任务标题"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">状态</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Task["status"])}
              className="w-full h-9 rounded-md border border-border bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              <option value="todo">待办</option>
              <option value="in_progress">进行中</option>
              <option value="completed">已完成</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">关联笔记 (可选)</label>
            <select
              value={noteId}
              onChange={(e) => setNoteId(e.target.value)}
              className="w-full h-9 rounded-md border border-border bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              <option value="">无关联</option>
              {notes.map((note) => (
                <option key={note.id} value={note.id}>
                  {note.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="ghost" onClick={onCancel}>
            取消
          </Button>
          <Button onClick={handleSave} disabled={!title.trim()}>
            <Save className="h-4 w-4 mr-1" />
            {isNew ? "创建" : "保存"}
          </Button>
        </div>
      </div>
    </div>
  )
}