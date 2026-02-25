"use client"

import { useState } from "react"
import { Search, FileText, CheckSquare, ChevronRight, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { Note, Task } from "@/lib/types"

interface SidebarProps {
  notes: Note[]
  tasks: Task[]
  activeView: "notes" | "tasks"
  onSelectNote: (note: Note) => void
  onSelectTask: (task: Task) => void
  onNewNote: () => void
  onNewTask: () => void
  onViewChange: (view: "notes" | "tasks") => void
}

export function Sidebar({
  notes,
  tasks,
  activeView,
  onSelectNote,
  onSelectTask,
  onNewNote,
  onNewTask,
  onViewChange,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedSections, setExpandedSections] = useState({
    notes: true,
    tasks: true,
  })

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const pendingTasks = tasks.filter((t) => t.status !== "completed")
  const completedTasks = tasks.filter((t) => t.status === "completed")

  const toggleSection = (section: "notes" | "tasks") => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  return (
    <aside className="w-64 h-screen bg-white border-r border-border flex flex-col">
      <div className="p-4 border-b border-border">
        <h1 className="text-xl font-semibold text-foreground mb-4">Nexus</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="搜索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <ScrollArea className="flex-1 p-2">
        <div className="mb-2">
          <button
            onClick={() => toggleSection("notes")}
            className="flex items-center w-full px-2 py-1.5 text-sm font-medium text-foreground hover:bg-muted rounded-md transition-colors"
          >
            <ChevronRight
              className={cn("h-4 w-4 mr-1 transition-transform", expandedSections.notes && "rotate-90")}
            />
            <FileText className="h-4 w-4 mr-2 text-accent" />
            知识库
            <span className="ml-auto text-xs text-gray-400">{notes.length}</span>
          </button>
          
          {expandedSections.notes && (
            <div className="ml-4 mt-1 space-y-0.5">
              {filteredNotes.map((note) => (
                <button
                  key={note.id}
                  onClick={() => {
                    onViewChange("notes")
                    onSelectNote(note)
                  }}
                  className="flex items-center w-full px-2 py-1.5 text-sm text-gray-600 hover:bg-muted rounded-md transition-colors truncate"
                >
                  <span className="truncate">{note.title}</span>
                </button>
              ))}
              <button
                onClick={onNewNote}
                className="flex items-center w-full px-2 py-1.5 text-sm text-accent hover:bg-muted rounded-md transition-colors"
              >
                <Plus className="h-4 w-4 mr-1" />
                新建笔记
              </button>
            </div>
          )}
        </div>

        <div className="mb-2">
          <button
            onClick={() => toggleSection("tasks")}
            className="flex items-center w-full px-2 py-1.5 text-sm font-medium text-foreground hover:bg-muted rounded-md transition-colors"
          >
            <ChevronRight
              className={cn("h-4 w-4 mr-1 transition-transform", expandedSections.tasks && "rotate-90")}
            />
            <CheckSquare className="h-4 w-4 mr-2 text-accent" />
            任务清单
            <span className="ml-auto text-xs text-gray-400">{pendingTasks.length}</span>
          </button>
          
          {expandedSections.tasks && (
            <div className="ml-4 mt-1 space-y-0.5">
              <button
                onClick={() => onViewChange("tasks")}
                className={cn(
                  "flex items-center w-full px-2 py-1.5 text-sm hover:bg-muted rounded-md transition-colors",
                  activeView === "tasks" ? "text-accent font-medium" : "text-gray-600"
                )}
              >
                全部任务
              </button>
              <button
                className="flex items-center w-full px-2 py-1.5 text-sm text-gray-600 hover:bg-muted rounded-md transition-colors"
              >
                待办
                <span className="ml-auto text-xs text-gray-400">{pendingTasks.length}</span>
              </button>
              <button
                className="flex items-center w-full px-2 py-1.5 text-sm text-gray-600 hover:bg-muted rounded-md transition-colors"
              >
                已完成
                <span className="ml-auto text-xs text-gray-400">{completedTasks.length}</span>
              </button>
              <button
                onClick={onNewTask}
                className="flex items-center w-full px-2 py-1.5 text-sm text-accent hover:bg-muted rounded-md transition-colors"
              >
                <Plus className="h-4 w-4 mr-1" />
                新建任务
              </button>
            </div>
          )}
        </div>
      </ScrollArea>
    </aside>
  )
}