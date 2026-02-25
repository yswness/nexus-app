# Nexus

A minimalist knowledge and task management app with Markdown support, bidirectional links, and Kanban-style task board.

## Features

### 📝 Notes Management
- **Markdown Editor**: Real-time preview with support for headings, bold, italic, lists
- **Bidirectional Links**: Use `[[note title]]` syntax to create links between notes
- **Tag System**: Organize notes with multiple tags

### ✅ Task Management
- **Dual View**: Switch between list and Kanban board views
- **Task Properties**: Title, status (Todo/In Progress/Completed), linked notes
- **Quick Actions**: Edit, delete, and change status via dropdown menu

### 🎨 UI/UX
- Claude-inspired minimal design
- Clean white background with subtle borders
- Smooth transitions and hover effects

## Tech Stack

- **Framework**: Next.js 14 (React)
- **Styling**: Tailwind CSS
- **UI Components**: Custom components inspired by Shadcn/UI
- **Icons**: Lucide React

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
nexus-app/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── ...
│   ├── sidebar.tsx
│   ├── task-list.tsx
│   ├── task-dialog.tsx
│   └── note-editor.tsx
└── lib/
    ├── types.ts
    └── utils.ts
```

## Data Model

### Note
| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| title | string | Note title |
| content | string | Markdown content |
| tags | string[] | Array of tags |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

### Task
| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| title | string | Task title |
| status | string | todo / in_progress / completed |
| noteId | string | Optional linked note ID |
| noteTitle | string | Optional linked note title |
| createdAt | Date | Creation timestamp |

## License

MIT