export interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Task {
  id: string
  title: string
  status: "todo" | "in_progress" | "completed"
  noteId?: string
  noteTitle?: string
  createdAt: Date
}

export interface NoteLink {
  sourceId: string
  targetId: string
}