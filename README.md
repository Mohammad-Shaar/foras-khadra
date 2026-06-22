# Foras Khadra — Opportunity

Discover grants, trainings, and competitions worldwide.

**Technologies**

- **Framework:** `Vite` with `React` and `TypeScript`
- **Styling:** `Tailwind CSS` (via `@tailwindcss/vite`)
- **Internationalization:** `i18next` and `react-i18next`
- **Icons:** `lucide-react` and `react-icons` (some icons replaced with inline SVGs)
- **Utilities & UI:** `date-fns`, `clsx`, `class-variance-authority`, `tailwind-merge`, `radix-ui`, `shadcn`
- **Animations:** `tw-animate-css` and `motion`
- **Build & Tooling:** `vite`, `typescript`, `eslint`, `gh-pages` (deploy)

**Prerequisites**

- Node.js installed (recommended: Node 16+)
- `npm` available in your PATH

**Install dependencies**

```bash
npm install
```

**Run development server**

```bash
npm run dev
```

Open the local dev server URL shown in the terminal (usually `http://localhost:5173`).

**Build for production**

```bash
npm run build
```

**Preview production build locally**

```bash
npm run preview
```

**Linting**

```bash
npm run lint
```

**Deploy**

This project includes a `deploy` script that uses `gh-pages` to publish the `dist` directory.

```bash
npm run deploy
```

**Notes**

- The site favicon is stored at `public/faviconV2.png`.
- Translations live in `src/lib/i18n.ts` and the `src` tree uses `react-i18next` for localization.
- If you run into issues, check your Node version and remove `node_modules` then reinstall.
