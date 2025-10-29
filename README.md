# 📝 Note-Taking Web App

A sleek, modern, and fully interactive **frontend-only** note-taking application built with **React + TypeScript + Vite**.  
It allows users to **create, edit, delete, tag, and archive notes** — all with a smooth and responsive interface styled using **Tailwind CSS** and **shadcn/ui**.

---

## ⚙️ Tech Stack

- **Framework:** React (with TypeScript)
- **Styling:** Tailwind CSS + shadcn/ui
- **State Management:** React Hooks + Context
- **Routing:** React Router
- **Build Tool:** Vite
- **Language:** TypeScript

---

## 🚀 Features

✅ **Core Functionality**

- Create, read, update, and delete notes (CRUD)
- Archive / unarchive notes easily
- Tag notes for better organization
- Filter notes by tags or search terms
- View archived and active notes separately

✅ **Enhanced UX**

- Beautiful tag display with spacing and hover effects
- Tag selector integrated beside “Tags” label in Sidebar
- Smooth modal transitions for creating/editing notes
- Instant feedback with hover, focus, and click states
- Keyboard navigation supported for accessibility

✅ **UI & Theming**

- Light/Dark mode with persistent theme preference
- Minimalistic UI powered by **shadcn/ui**
- Fully responsive layout (mobile → desktop)
- Animated theme switcher

✅ **Authentication (Optional Feature)**

- Simple login page with React Context for state
- Protect routes using `AuthProvider` and `ProtectedRoute`

✅ **Developer Features**

- Strong TypeScript types for notes, tags, and context
- Modular architecture with hooks and reusable UI components
- ESLint + TypeScript support for clean, safe code
- Fast refresh during development via Vite

---

## 🧩 Project Structure

```
notes-app/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx              # Top bar with search, create button, and theme toggle
│   │   │   ├── Sidebar.tsx             # Sidebar navigation with improved tags layout
│   │   │   └── ThemeSwitcher.tsx       # Dark/Light mode toggle
│   │   │
│   │   ├── notes/
│   │   │   ├── NoteCard.tsx            # Displays note preview
│   │   │   └── NoteModal.tsx           # Modal for create/edit notes
│   │   │
│   │   ├── RightPane.tsx               # Displays note details or editor
│   │   │
│   │   └── ui/                         # shadcn/ui reusable components
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Textarea.tsx
│   │       ├── Card.tsx
│   │       └── Dialog.tsx
│   │
│   ├── pages/
│   │   ├── AllNotes.tsx                # Displays all active notes
│   │   ├── ArchivedNotes.tsx           # Displays archived notes
│   │   └── Login.tsx                   # Login page (uses Auth context)
│   │
│   ├── context/
│   │   ├── AuthContext.tsx             # Authentication context + provider
│   │
│   ├── hooks/
│   │   ├── useNotes.ts                 # CRUD logic & localStorage sync
│   │   ├── useTheme.ts                 # Light/Dark mode persistence
│   │   └── useAuth.ts                  # Auth context consumer hook
│   │
│   ├── utils/
│   │   ├── helpers.ts                  # formatDate, filterNotes, etc.
│   │
│   ├── types/
│   │   └── note.ts                     # Type definitions for Note & Tag
│   │
│   ├── assets/
│   │   ├── logo.svg
│   │   └── icons/
│   │
│   ├── App.tsx                         # Root app layout + routes + providers
│   └── main.tsx                        # Entry point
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

- 🔄 Persistent note syncing via browser local storage or IndexedDB
- 🎨 Additional color themes (blue, green, purple, etc.)
- 🧠 AI-assisted note suggestions (titles, tags, summaries)
- 📎 Drag-and-drop note reordering
- 📅 Sort/filter by date, title, or tag
- 🔐 Login persistence using localStorage

---

## 💡 How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in browser
http://localhost:5173/
```

---

✨ **Enjoy building and extending your modern Note-Taking Web App!**  
Built with ❤️ using React + TypeScript + Tailwind.

---
