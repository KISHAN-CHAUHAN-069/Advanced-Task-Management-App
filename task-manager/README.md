# ZenithTask - Advanced Task Management App

ZenithTask is a modern, responsive, and type-safe Task Management application built using Next.js 14+ (App Router), TypeScript, and Tailwind CSS. It features a drag-and-drop task board with priority columns, search, filtering, custom due dates, status updates, and local storage state persistence.

---

## ✨ Features

- **Drag and Drop Board**: Real-time card reordering within columns or moving between priorities (High, Medium, Low) powered by `@hello-pangea/dnd`.
- **Advanced Searching & Filtering**: Find tasks instantly by title or description, or narrow down by completion status, priority weight, and calendar due date ranges (Today, This Week, Overdue).
- **Interactive Modals**: Form modal to create and edit tasks with title/description validation and integrated custom datepicker.
- **Statistics Dashboard**: Real-time counter metrics tracking total tasks, pending list, completed list, and urgent (High priority pending) tasks.
- **Safety Dialogs**: Warning prompt before permanent deletions to prevent accidental loss.
- **Local Persistence & Hydration Guard**: Safely synchronizes all task updates to the browser's `localStorage` while completely avoiding Next.js SSR hydration warnings.
- **Professional Dark Theme**: Minimalist, clean corporate Slate/Indigo design scheme. No distracting AI-vibe neon glow blobs or rainbow gradients.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Drag & Drop**: [@hello-pangea/dnd](https://github.com/hello-pangea/dnd)
- **Date Picker**: [react-datepicker](https://github.com/Hacker0x01/react-datepicker)
- **Icons**: [lucide-react](https://lucide.dev/)

---

## 📂 Folder Structure

```text
task-manager/
├── app/
│   ├── layout.tsx           # Root layout, fonts, metadata
│   ├── page.tsx             # Main dashboard (renders TaskBoard)
│   └── globals.css          # Tailwind base & Datepicker overrides
│
├── components/
│   ├── TaskBoard.tsx        # DnD wrapper & statistics state coordinator
│   ├── TaskColumn.tsx       # Droppable stream representing priority lanes
│   ├── TaskCard.tsx         # Draggable task card with details & actions
│   ├── TaskModal.tsx        # Create / Edit form modal with Datepicker
│   ├── SearchBar.tsx        # Translucent search filter input
│   ├── FilterBar.tsx        # Select selectors for priority/status/date
│   └── ConfirmDialog.tsx    # Delete confirmation modal overlay
│
├── hooks/
│   ├── useTasks.ts          # Task CRUD reducer state & localStorage sync
│   └── useLocalStorage.ts   # Generic localStorage hook (hydration-safe)
│
├── types/
│   └── task.ts              # TypeScript interfaces & types
│
├── utils/
│   ├── taskUtils.ts         # Query searching & filtering utilities
│   └── dateUtils.ts         # Calendar due-date status helpers
│
└── constants/
    └── index.ts             # Priority labels, colors, and defaults
```

---

## 🚀 Getting Started

Follow these steps to clone, install, and run the project locally.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v18.0.0 or higher) installed on your system.

### Installation

1. Clone this repository (if cloning from remote):
   ```bash
   git clone https://github.com/KISHAN-CHAUHAN-069/Advanced-Task-Management-App.git
   ```

2. Navigate into the project subdirectory:
   ```bash
   cd Advanced-Task-Management-App/task-manager
   ```

3. Install the dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

### Running the App

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Building for Production

To compile a production build:
```bash
npm run build
```

To run the built app in production mode:
```bash
npm start
```

### Code Formatting & Quality

To run ESLint checking:
```bash
npm run lint
```
