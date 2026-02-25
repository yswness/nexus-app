"use client"

import { useState, useEffect } from "react"
import { Save, Eye, Edit2, Tag, X, Link2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Note } from "@/lib/types"

interface NoteEditorProps {
  note: Note | null
  onSave: (note: Omit<Note, "id" | "createdAt" | "updatedAt">) => void
  onCancel: () => void
  isNew?: boolean
}

function parseMarkdown(content: string): string {
  let html = content
  
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-4 mb-2">$1</h2>')
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-4 mb-3">$1</h1>')
  
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>')
  
  html = html.replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>')
  html = html.replace(/(<li.*<\/li>\n?)+/g, '<ul class="list-disc list-inside my-2">$&</ul>')
  
  html = html.replace(/\[\[(.*?)\]\]/g, '<a href="#" class="text-accent hover:underline bg-accent/10 px-1 rounded">$1</a>')
  
  html = html.replace(/\n/g, '<br/>')
  
  return html
}

export function NoteEditor({ note, onSave, onCancel, isNew = false }: NoteEditorProps) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState("")
  const [isPreview, setIsPreview] = useState(false)

  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setContent(note.content)
      setTags(note.tags)
    } else {
      setTitle("")
      setContent("")
      setTags([])
    }
  }, [note])

  const handleSave = () => {
    if (!title.trim()) return
    onSave({
      title: title.trim(),
      content,
      tags,
    })
  }

  const addTag = () => {
    const tag = tagInput.trim()
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag])
      setTagInput("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addTag()
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-foreground">
          {isNew ? "新建笔记" : "编辑笔记"}
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsPreview(!isPreview)}
          >
            {isPreview ? (
              <>
                <Edit2 className="h-4 w-4 mr-1" />
                编辑
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 mr-1" />
                预览
              </>
            )}
          </Button>
          <Button variant="ghost" size="sm" onClick={onCancel}>
            取消
          </Button>
          <Button size="sm" onClick={handleSave} disabled={!title.trim()}>
            <Save className="h-4 w-4 mr-1" />
            保存
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4 overflow-auto">
        <Input
          placeholder="笔记标题"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-lg font-medium"
        />

        <div className="flex items-center gap-2 flex-wrap">
          <Tag className="h-4 w-4 text-gray-400" />
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="gap-1">
              {tag}
              <button onClick={() => removeTag(tag)} className="hover:text-accent">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          <Input
            placeholder="添加标签"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            onBlur={addTag}
            className="w-24 h-7 text-sm"
          />
        </div>

        {isPreview ? (
          <div className="flex-1 border border-border rounded-md p-4 overflow-auto bg-white">
            <div 
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }}
            />
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <Textarea
              placeholder="开始编写...&#10;&#10;支持的语法:&#10;# 标题&#10;**粗体** *斜体*&#10;- 列表&#10;[[链接笔记]]"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="flex-1 min-h-[400px] resize-none font-mono text-sm"
            />
            <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
              <Link2 className="h-3 w-3" />
              使用 [[笔记标题]] 创建双向链接
            </div>
          </div>
        )}
      </div>
    </div>
  )
}