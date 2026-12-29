
# MD Nazmus Sakib Tamim — Portfolio

Standalone static developer portfolio hosted at [https://sakibtamim.github.io/](https://sakibtamim.github.io/).

> The full-stack Vercel version (with backend integrations) lives in [`sakibtamim/portfolio-personal`](https://github.com/sakibtamim/portfolio-personal).

## Tech Stack

- **Framework**: Next.js 14 (App Router, static export via `output: 'export'`)
- **Styling**: Tailwind CSS + `next-themes` (dark/light mode)
- **Motion & UI**: Framer Motion, Lucide React, `@tabler/icons-react`, `react-icons`
- **Activity Graph**: `react-github-calendar`
- **Language**: TypeScript

## Local Development

Requires Node.js 20+ and `pnpm`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to preview the site locally.

## Verification & Build

```bash
pnpm test
pnpm run build
```

`pnpm run build` outputs the static site to `./out` with unoptimized images (`images.unoptimized: true`).

## Deployment

Pushes to `main` are built and deployed automatically to GitHub Pages via [`.github/workflows/pages.yml`](.github/workflows/pages.yml) using native `actions/upload-pages-artifact` and `actions/deploy-pages` (with `out/.nojekyll` ensured in CI).

## License

Available under the [MIT License](LICENSE).
