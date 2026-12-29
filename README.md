# MD Nazmus Sakib Tamim — Portfolio

Personal developer portfolio deployed as a standalone static site at **[https://sakibtamim.github.io/](https://sakibtamim.github.io/)**.

Built with Next.js 14 static export (`output: 'export'`) and deployed automatically via native GitHub Pages Actions. It shares the visual design of the full-stack Vercel deployment while running completely backend-free.

> Looking for the full-stack version (with contact form, booking, blog, admin panel, and API routes)? See **[https://sakibtamim.vercel.app/](https://sakibtamim.vercel.app/)** (`sakibtamim/portfolio-personal`).

## Highlights

- **Zero backend / static-only**: No API routes, database, auth, admin dashboard, contact form, or booking widgets.
- **Featured projects (`6`)**: Filterable showcase covering *Systems & Streaming* (including [Purrfect Download Manager](https://sakibtamim.github.io/purrfect-download-manager/), Jasper, and PurrTrack) and *Client Healthcare* platforms, each with a dedicated detail page.
- **Services (`5`)**: Frontend Development, UI/UX Implementation, Performance Optimization, API Integration, and Deployment & DevOps.
- **GitHub activity**: Live client-side contribution calendar via `react-github-calendar`.
- **Dark & light mode**: Neutral editorial layout with floating bottom dock, smooth scrolling (`Lenis`), and persistent theme switching (`next-themes`).
- **Static resume**: Direct link to [`public/pdf/Resume_MD_Nazmus_Sakib_Tamim.pdf`](public/pdf/Resume_MD_Nazmus_Sakib_Tamim.pdf).

## Tech Stack

- **Framework**: Next.js 14 (App Router, `output: 'export'`, `images: { unoptimized: true }`)
- **UI & Styling**: React 18, TypeScript, Tailwind CSS, `next-themes`
- **Motion & Icons**: Framer Motion, Lenis, Lucide React, `@tabler/icons-react`, `react-icons`
- **Data Visualization**: `react-github-calendar`
- **Package Manager**: `pnpm` (Node.js 20+)

## Repository Structure

```text
.
├── .github/workflows/pages.yml   # Native GitHub Pages build & deploy workflow
├── public/                       # Static assets (project previews, service art, PDFs, .nojekyll)
├── src/
│   ├── app/                      # App Router pages (/, /projects, /projects/[id], /services/[id])
│   ├── components/               # Home sections, layout shell/floating dock, project cards
│   ├── config/site.ts            # Portfolio content, projects, skills, experience & services
│   ├── lib/utils.ts              # Shared helpers
│   └── providers/                # Theme & smooth-scroll providers
├── next.config.js                # Static export config (root domain, no basePath)
└── pnpm-workspace.yaml           # Allowed native build scripts (unrs-resolver)
```

## Local Development

Requires **Node.js 20+** and **`pnpm`**.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to preview locally.

## Verification & Build

```bash
pnpm test       # TypeScript check (tsc --noEmit)
pnpm run build  # Outputs static bundle to ./out
```

## Deployment

Every push to `main` triggers [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which builds `./out`, ensures `out/.nojekyll` is present, and deploys directly to **`https://sakibtamim.github.io/`** using `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages` (built-in `GITHUB_TOKEN`, no extra secrets required).

## Updating Content

- **Projects / Experience / Skills / Services**: Edit [`src/config/site.ts`](src/config/site.ts) and add matching assets under `public/`.
- **Resume PDF**: Replace `public/pdf/Resume_MD_Nazmus_Sakib_Tamim.pdf`.

## License

Available under the [MIT License](LICENSE).
