# 🐙 GitHub Explorer

A modern React application to search GitHub repositories and explore any user's projects — built with React 19, Vite, and the GitHub REST API.

![GitHub Explorer](https://img.shields.io/badge/React-19-blue?logo=react) ![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite) ![GitHub API](https://img.shields.io/badge/GitHub-REST%20API-black?logo=github)

---

## 🚀 Live Demo

> Coming soon — deploy via Vercel or Netlify

---

## 📸 Features

- 🔍 Search GitHub repositories by keyword
- 👤 Browse any GitHub user's public repositories
- ⏳ Loading states and error handling
- 📦 Reusable components: `SearchBar`, `RepoCard`, `LoadingSpinner`, `ErrorMessage`
- 🎨 Dark GitHub-themed UI

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| GitHub REST API | Data source (no auth required) |
| Custom Hooks | State management (`useGitHub`) |
| CSS | Styling (no external UI library) |

---

## 📁 Project Structure

```
src/
├── api/
│   └── github.js          # GitHub API calls
├── hooks/
│   └── useGitHub.js       # Custom hook for loading/error/data state
├── components/
│   ├── SearchBar.jsx      # Search input with mode toggle
│   ├── RepoCard.jsx       # Repository display card
│   ├── LoadingSpinner.jsx # Loading indicator
│   └── ErrorMessage.jsx   # Error display
├── App.jsx                # Root component
├── index.css              # Global styles
└── main.jsx               # Entry point
```

---

## ⚙️ Run Locally

```bash
# Clone the repo
git clone https://github.com/Breechelugui/level-2-task-1-codveda.git

# Navigate into the project
cd level-2-task-1-codveda

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔧 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

---

## 📡 API Reference

Uses the public [GitHub REST API](https://docs.github.com/en/rest) — no authentication or API key required.

| Endpoint | Usage |
|----------|-------|
| `GET /search/repositories?q={query}` | Search repos by keyword |
| `GET /users/{username}/repos` | Get a user's repositories |

---

## 🤝 Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'feat: add your feature'`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

MIT © [Breechelugui](https://github.com/Breechelugui)
