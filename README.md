# Job Cards

A small React app that displays job listings as cards in a responsive grid. Each card shows company branding, role, tags, salary, location, and actions to **save** or **apply**. Save and apply states are toggled in memory (no backend).

## Tech stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [lucide-react](https://lucide.dev/) for bookmark icons on the save button
- Plain CSS (`App.css`, `Card.css`)

## Features

- **Responsive layout**: `App` renders cards in a CSS grid with `repeat(auto-fit, minmax(350px, 1fr))` so columns reflow as the viewport changes.
- **Save**: Toggles `saved` on the job; the button shows “Save” / “Saved” with `Bookmark` / `BookmarkCheck` icons and inverted styling when saved.
- **Apply**: Toggles `applied`; the button switches to a green “Applied” style when active.
- **Static sample data**: Fifteen demo jobs in `src/data.js` with remote image URLs for company logos.

## Project structure

| Path | Role |
|------|------|
| `src/main.jsx` | Mounts `<App />` into `#root`. |
| `src/App.jsx` | Holds job state (`useState` seeded from `data.js`), `handleSave` / `handleApply`, and maps jobs to `<Card />`. |
| `src/Card.jsx` | Single job card UI and wiring for save/apply callbacks. |
| `src/data.js` | Default `jobs` array exported as the module default. |
| `src/App.css` | Global reset, Inter font, page background. |
| `src/Card.css` | Card layout and typography. |

## Job object shape

Each entry in `src/data.js` looks like:

- `id` — unique number
- `company` — display name (also used for logo `alt` text)
- `img` — logo URL
- `role` — job title
- `posted` — human-readable string (e.g. `"5 days ago"`)
- `salary` — display string
- `location` — city or `"Remote"`
- `tags` — array of short labels (employment type, level, etc.)
- `saved` — boolean
- `applied` — boolean

## Scripts

From the project directory:

```bash
npm install
npm run dev      # start dev server (Vite)
npm run build    # production build
npm run preview  # serve the production build locally
npm run lint     # ESLint
```

## Notes

- Logos are loaded from the public web; offline or blocked requests may show broken images.
- State resets on full page reload because nothing is persisted to storage or an API.
