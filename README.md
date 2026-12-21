# Vishva Niketan Web Portal

Public-facing website for **Vishva Niketan International Peace & Meditation Centre** — no user authentication required.

## Tech Stack

- **React 19** with TypeScript
- **Vite** for development and builds
- **Tailwind CSS v4** for styling
- **React Router** for client-side navigation
- **Lucide React** for icons

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
cd frontend
npm run build
npm run preview
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, vision pillars, featured programmes |
| `/about` | About overview with links to sub-pages |
| `/about/founder` | Founder Dr A T Ariyaratne |
| `/about/history` | Centre history timeline |
| `/about/trust` | A T Ariyaratne Charitable Trust |
| `/about/people` | Leadership and community |
| `/centre` | The Centre — facilities and overview |
| `/programmes` | All programmes and services |
| `/connect` | Contact form, map, and details |

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── layout/     # Header, Footer, Layout
│   │   └── ui/         # Reusable UI components
│   ├── data/           # Site content and configuration
│   ├── pages/          # Route pages
│   ├── App.tsx         # Router setup
│   └── main.tsx        # Entry point
└── public/             # Static assets
```

## Notes

- The contact form is frontend-only (no backend). Wire it to your API or email service when ready.
- Language switcher UI is in place for English, Sinhala, and Tamil — i18n can be added later.
- Images use Unsplash placeholders; replace with centre photography when available.
