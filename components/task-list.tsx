"use client"

import { useState } from "react"
import { CheckCircle2, Circle, Link2, MoreHorizontal, LayoutGrid, List, Pencil, Trash2, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { Task } from "@/lib/types"

interface TaskListProps {
  tasks: Task[]
  onTaskStatusChange: (taskId: string, status: Task["status"]) => void
  onTaskSelect: (task: Task) => void
  onTaskDelete: (taskId: string) => void
}

export function TaskList({ tasks, onTaskStatusChange, onTaskSelect, onTaskDelete }: TaskListProps) {
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list")

  const statusConfig = {
    todo: { label: "待办", color: "bg-gray-100 text-gray-600", next: "in_progress" as const },
    in_progress: { label: "进行中", color: "bg-blue-50 text-blue-600", next: "completed" as const },
    completed: { label: "已完成", color: "bg-green-50 text-green-600", next: "todo" as const },
  }

  const sortedTasks = [...tasks].sort((a, b) => {
    const order = { todo: 0, in_progress: 1, completed: 2 }
    return order[a.status] - order[b.status]
  })

  const kanbanColumns = [
    { id: "todo" as const, title: "待办", tasks: tasks.filter((t) => t.status === "todo") },
    { id: "in_progress" as const, title: "进行中", tasks: tasks.filter((t) => t.status === "in_progress") },
    { id: "completed" as const, title: "已完成", tasks: tasks.filter((t) => t.status === "completed") },
  ]

  const TaskCard = ({ task }: { task: Task }) => (
    <Card
      className="cursor-pointer hover:border-accent/50 transition-colors group"
      onClick={() => onTaskSelect(task)}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onTaskStatusChange(task.id, statusConfig[task.status].next)
            }}
            className="mt-0.5"
          >
            {task.status === "completed" ? (
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            ) : (
              <Circle className="h-5 w-5 text-gray-300 hover:text-accent transition-colors" />
            )}
          </button>
          <div className="flex-1 min-w-0">
            <p
              className={cn(
                "text-sm font-medium",
                task.status === "completed" && "line-through text-gray-400"
              )}
            >
              {task.title}
            </p>
            {task.noteTitle && (
              <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                <Link2 className="h-3 w-3" />
                <span className="truncate">{task.noteTitle}</span>
              </div>
            )}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onTaskSelect(task) }}>
                <Pencil className="h-4 w-4 mr-2" />
                编辑
              </DropdownMenuItem>
              {task.status !== "in_progress" && (
                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onTaskStatusChange(task.id, "in_progress") }}>
                  <ArrowRight className="h-4 w-4 mr-2" />
                  开始进行
                </DropdownMenuItem>
              )}
              <DropdownMenuItem 
                onClick={(e) => { e.stopPropagation(); onTaskDelete(task.id) }}
                className="text-red-600"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                删除
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  )

  if (viewMode === "kanban") {
    return (
      <div className="h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-foreground">任务看板</h2>
          <div className="flex items-center gap-1 border border-border rounded-md p-1">
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="h-8"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "kanban" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("kanban")}
              className="h-8"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex-1 flex gap-4 overflow-x-auto pb-4">
          {kanbanColumns.map((column) => (
            <div key={column.id} className="flex-shrink-0 w-72">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-foreground">{column.title}</h3>
                <Badge variant="secondary">{column.tasks.length}</Badge>
              </div>
              <div className="space-y-3">
                {column.tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-foreground">任务列表</h2>
        <div className="flex items-center gap-1 border border-border rounded-md p-1">
          <Button
            variant={viewMode === "list" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("list")}
            className="h-8"
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "kanban" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("kanban")}
            className="h-8"
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-auto">
        {sortedTasks.map((task) => (
          <Card
            key={task.id}
            className="cursor-pointer hover:border-accent/50 transition-colors group"
            onClick={() => onTaskSelect(task)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onTaskStatusChange(task.id, statusConfig[task.status].next)
                  }}
                >
                  {task.status === "completed" ? (
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-gray-300 hover:text-accent transition-colors" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-sm font-medium",
                      task.status === "completed" && "line-through text-gray-400"
                    )}
                  >
                    {task.title}
                  </p>
                </div>

                <Badge className={cn("text-xs", statusConfig[task.status].color)}>
                  {statusConfig[task.status].label}
                </Badge>

                {task.noteTitle && (
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Link2 className="h-3 w-3" />
                    <span className="truncate max-w-24">{task.noteTitle}</span>
                  </div>
                )}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onTaskSelect(task) }}>
                      <Pencil className="h-4 w-4 mr-2" />
                      编辑
                    </DropdownMenuItem>
                    {task.status !== "in_progress" && (
                      <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onTaskStatusChange(task.id, "in_progress") }}>
                        <ArrowRight className="h-4 w-4 mr-2" />
                        开始进行
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem 
                      onClick={(e) => { e.stopPropagation(); onTaskDelete(task.id) }}
                      className="text-red-600"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      删除
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}

        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <Circle className="h-12 w-12 mb-4" />
            <p>暂无任务</p>
            <p className="text-sm">点击左侧新建任务开始</p>
          </div>
        )}
      </div>
    </div>
  )
}