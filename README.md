# ✦ Todo App

A feature-rich React To-Do application with a dark minimal design.

LIVE DEMO- https://todo-app-using-react-f9yo.vercel.app/

## Tech Stack

| Package | Purpose |
|---|---|
| React 18 | UI framework |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| React Router v6 | Multi-page navigation |
| React Hook Form | Form handling & validation |
| React Hot Toast | Notifications |
| React Icons | Icon library |
| date-fns | Date formatting |
| Axios | HTTP client |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm start
# → Opens at http://localhost:3000

# Build for production
npm run build
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/todo-app.git
git branch -M main
git push -u origin main
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.js
│   ├── TodoForm.js
│   ├── TodoItem.js
│   └── FilterBar.js
├── pages/
│   ├── HomePage.js
│   ├── StatsPage.js
│   └── AboutPage.js
├── hooks/
│   └── useTodos.js   ← context + state
├── App.js
└── index.css         ← Tailwind directives
```
