"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { TaskList } from "@/components/task-list"
import { NoteEditor } from "@/components/note-editor"
import { TaskDialog } from "@/components/task-dialog"
import { Note, Task } from "@/lib/types"

const initialNotes: Note[] = [
  {
    id: "1",
    title: "项目规划笔记",
    content: "# 项目规划\n\n## 目标\n- 完成MVP\n- 用户测试\n\n关联: [[技术架构]]",
    tags: ["项目", "规划"],
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    title: "技术架构",
    content: "# 技术架构\n\n## 前端\n- Next.js\n- Tailwind CSS\n\n## 后端\n- Supabase",
    tags: ["技术"],
    createdAt: new Date("2024-01-16"),
    updatedAt: new Date("2024-01-16"),
  },
  {
    id: "3",
    title: "周会议记录",
    content: "# 周会议记录\n\n## 本周完成\n- UI设计\n- 数据库设计",
    tags: ["会议"],
    createdAt: new Date("2024-01-17"),
    updatedAt: new Date("2024-01-17"),
  },
]

const initialTasks: Task[] = [
  {
    id: "1",
    title: "完成侧边栏组件开发",
    status: "completed",
    noteId: "2",
    noteTitle: "技术架构",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    title: "实现任务列表功能",
    status: "in_progress",
    noteId: "1",
    noteTitle: "项目规划笔记",
    createdAt: new Date("2024-01-16"),
  },
  {
    id: "3",
    title: "添加Markdown编辑器",
    status: "todo",
    createdAt: new Date("2024-01-17"),
  },
  {
    id: "4",
    title: "实现双向链接功能",
    status: "todo",
    noteId: "2",
    noteTitle: "技术架构",
    createdAt: new Date("2024-01-18"),
  },
  {
    id: "5",
    title: "完成用户测试",
    status: "todo",
    noteId: "1",
    noteTitle: "项目规划笔记",
    createdAt: new Date("2024-01-19"),
  },
]

type ViewMode = "notes" | "tasks" | "note-edit" | "task-edit"

export default function Home() {
  const [notes, setNotes] = useState<Note[]>(initialNotes)
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [activeView, setActiveView] = useState<ViewMode>("tasks")
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isNewNote, setIsNewNote] = useState(false)
  const [isNewTask, setIsNewTask] = useState(false)

  const handleViewChange = (view: "notes" | "tasks") => {
    setActiveView(view)
    setSelectedNote(null)
    setSelectedTask(null)
    setIsNewNote(false)
    setIsNewTask(false)
  }

  const handleSelectNote = (note: Note) => {
    setSelectedNote(note)
    setIsNewNote(false)
    setActiveView("note-edit")
  }

  const handleSelectTask = (task: Task) => {
    setSelectedTask(task)
    setIsNewTask(false)
    setActiveView("task-edit")
  }

  const handleNewNote = () => {
    setSelectedNote(null)
    setIsNewNote(true)
    setActiveView("note-edit")
  }

  const handleNewTask = () => {
    setSelectedTask(null)
    setIsNewTask(true)
    setActiveView("task-edit")
  }

  const handleSaveNote = (noteData: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
    if (isNewNote) {
      const newNote: Note = {
        ...noteData,
        id: String(Date.now()),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setNotes((prev) => [...prev, newNote])
    } else if (selectedNote) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === selectedNote.id
            ? { ...n, ...noteData, updatedAt: new Date() }
            : n
        )
      )
    }
    setActiveView("notes")
    setSelectedNote(null)
    setIsNewNote(false)
  }

  const handleSaveTask = (taskData: Omit<Task, "id" | "createdAt"> & { id?: string }) => {
    if (isNewTask) {
      const newTask: Task = {
        ...taskData,
        id: String(Date.now()),
        createdAt: new Date(),
      }
      setTasks((prev) => [...prev, newTask])
    } else if (taskData.id) {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskData.id ? { ...t, ...taskData } : t))
      )
    }
    setActiveView("tasks")
    setSelectedTask(null)
    setIsNewTask(false)
  }

  const handleTaskStatusChange = (taskId: string, status: Task["status"]) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status } : task))
    )
  }

  const handleTaskDelete = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  const handleCancelEdit = () => {
    setActiveView(isNewNote ? "notes" : "tasks")
    setSelectedNote(null)
    setSelectedTask(null)
    setIsNewNote(false)
    setIsNewTask(false)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        notes={notes}
        tasks={tasks}
        activeView={activeView === "notes" || activeView === "note-edit" ? "notes" : "tasks"}
        onSelectNote={handleSelectNote}
        onSelectTask={handleSelectTask}
        onNewNote={handleNewNote}
        onNewTask={handleNewTask}
        onViewChange={handleViewChange}
      />
      
      <main className="flex-1 p-8 overflow-auto">
        {activeView === "tasks" && (
          <TaskList
            tasks={tasks}
            onTaskStatusChange={handleTaskStatusChange}
            onTaskSelect={handleSelectTask}
            onTaskDelete={handleTaskDelete}
          />
        )}

        {activeView === "notes" && (
          <div className="h-full flex flex-col items-center justify-center text-gray-400">
            <p className="text-lg mb-2">选择一个笔记开始编辑</p>
            <p className="text-sm">或点击左侧「新建笔记」创建新笔记</p>
          </div>
        )}

        {activeView === "note-edit" && (
          <NoteEditor
            note={selectedNote}
            onSave={handleSaveNote}
            onCancel={handleCancelEdit}
            isNew={isNewNote}
          />
        )}

        {activeView === "task-edit" && (
          <TaskDialog
            task={selectedTask}
            notes={notes}
            onSave={handleSaveTask}
            onCancel={handleCancelEdit}
            isNew={isNewTask}
          />
        )}
      </main>
    </div>
  )
}