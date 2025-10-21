# 📝 Note-Taking Web App

A simple and modern **frontend-only** note-taking app built with **React + TypeScript + Vite**.  
Users can easily create, edit, delete, and organize their notes with elegant UI components styled using **Tailwind CSS** and **shadcn/ui**.

---

## ⚙️ Tech Stack

- **Framework:** React (with TypeScript)
- **Styling:** Tailwind CSS + shadcn/ui
- **State Management:** React Hooks
- **Build Tool:** Vite
- **Language:** TypeScript

---

## 🚀 Features

- Create, read, update, and delete notes (CRUD)
- Archive and view archived notes
- Filter notes by tags
- Search notes by title, tag, or content
- Choose color and font themes
- Fully responsive design
- Keyboard navigation support
- Validation for required fields
- Hover and focus effects for all interactive elements

---

## 🧩 Project Structure

```
notes-app/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx              # Top bar with search, create button, and theme toggle
│   │   │   ├── Sidebar.tsx             # Sidebar navigation (tags, archived, etc.)
│   │   │   └── ThemeSwitcher.tsx       # Dark/Light mode switcher button
│   │   │
│   │   ├── notes/
│   │   │   ├── NoteCard.tsx            # Displays a single note preview
│   │   │   └── NoteModal.tsx           # Modal for creating/editing a note
│   │   │
│   │   ├── RightPane.tsx               # Displays selected note details or editor
│   │   │
│   │   └── ui/                         # shadcn/ui reusable components
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Textarea.tsx
│   │       ├── Card.tsx
│   │       └── Dialog.tsx
│   │
│   ├── pages/
│   │   ├── AllNotes.tsx                # All active notes
│   │   ├── ArchivedNotes.tsx           # Archived notes
│   │   
│   │
│   ├── hooks/
│   │   ├── useNotes.ts                 # Notes CRUD, archive, and localStorage sync
│   │   ├── useTheme.ts                 # Theme management (light/dark) using localStorage
│   │            
│   │
│   ├── utils/
│   │   ├── helpers.ts                  # Helper utilities (formatDate, filterNotes, storage)
│   │   └── types.ts                    # Shared TS types if needed globally
│   │
│   ├── types/
│   │   └── note.ts                     # Note and Tag type definitions
│   │
│   ├── assets/
│   │   ├── logo.svg
│   │   └── icons/
│   │
│   ├── App.tsx                         # Root app layout and route configuration
│   └── main.tsx                        # Application entry point
│
├── public/
│   └── favicon.ico
│
├── tailwind.config.ts
├── postcss.config.js
├── shadcn.config.json
├── tsconfig.json
├── vite.config.ts
└── package.json


```

---

## 🌙 Future Enhancements

- Sync notes with browser local storage
- Add dark/light mode toggle animation
- Drag-and-drop note organization
- Multiple color themes

---

## 💡 How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in browser
http://localhost:5173/


---

✨ **Enjoy building your modern Note-Taking Web App!**

```
