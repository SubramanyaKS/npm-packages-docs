# npm Packages & Developer Docs Hub

A lightweight, interactive React + Vite + TypeScript documentation portal showcasing all **9 open-source npm packages** built by [Subramanya KS](https://github.com/SubramanyaKS).

## Features

- **Live npm Registry Stats:** Automatically fetches the latest version and monthly download count for every package via the public npm API.
- **Dogfooded Live:** Uses your own published [`react-use-localstate`](https://www.npmjs.com/package/react-use-localstate) and [`reactjs-toggleswitch`](https://www.npmjs.com/package/reactjs-toggleswitch) packages directly inside the site (for dark/light theme persistence and interactive demos).
- **5 Interactive Playgrounds:**
  - `@subramanyaks/env-drift` CLI simulator (`default`, `--sync`, `--types`, `--ci`)
  - `react-use-localstate` live persisted note & counter
  - `reactjs-toggleswitch` live color & disabled toggle
  - `reactjs-texttospeech` live Web Speech API demo (rate, pitch, play/pause/stop)
  - `reactjs-accordion-ui` live single/multi-open accordion
- **Search, Filters & Deep Links:** Instant search, category pills (`All`, `CLI`, `React`, `Utility`), one-click copy commands, and shareable URL hashes (e.g. `#env-drift`, `#reactjs-texttospeech`).
- **Auto-Deploy to GitHub Pages:** Includes [.github/workflows/deploy.yml](.github/workflows/deploy.yml) with relative asset paths (`base: "./"`).

## Showcased Packages

| Package | Category | Links |
| :--- | :--- | :--- |
| **`@subramanyaks/env-drift`** | CLI + Lib | [npm](https://www.npmjs.com/package/@subramanyaks/env-drift) · [GitHub](https://github.com/SubramanyaKS/env-drift) |
| **`@subramanyaks/dead-assets`** | CLI + Lib | [npm](https://www.npmjs.com/package/@subramanyaks/dead-assets) · [GitHub](https://github.com/SubramanyaKS/dead-assets) |
| **`react-use-localstate`** | React Hook | [npm](https://www.npmjs.com/package/react-use-localstate) · [GitHub](https://github.com/SubramanyaKS/react-use-localstate) |
| **`reactjs-toggleswitch`** | React UI | [npm](https://www.npmjs.com/package/reactjs-toggleswitch) · [GitHub](https://github.com/SubramanyaKS/reactjs-toggleswitch) |
| **`reactjs-texttospeech`** | React Hook | [npm](https://www.npmjs.com/package/reactjs-texttospeech) · [GitHub](https://github.com/SubramanyaKS/reactjs-texttospeech) |
| **`reactjs-accordion-ui`** | React UI | [npm](https://www.npmjs.com/package/reactjs-accordion-ui) · [GitHub](https://github.com/SubramanyaKS/reactjs-accordion-ui) |
| **`fetch-retry-logic`** | Utility | [npm](https://www.npmjs.com/package/fetch-retry-logic) · [GitHub](https://github.com/SubramanyaKS/fetch-retry-logic) |
| **`openweathermap-fetcher`** | Utility | [npm](https://www.npmjs.com/package/openweathermap-fetcher) · [GitHub](https://github.com/SubramanyaKS/openweathermap-fetcher) |
| **`create-basic-web`** | CLI | [npm](https://www.npmjs.com/package/create-basic-web) · [GitHub](https://github.com/SubramanyaKS/create-basic-web) |

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Adding a New Package

All package cards and documentation modals are data-driven. To add a new package, append an entry to `PACKAGES` in [`src/data/packages.ts`](./src/data/packages.ts) (and optionally add a playground in [`src/components/Playgrounds.tsx`](./src/components/Playgrounds.tsx)).

## Deploying to GitHub Pages

1. Push this repository to GitHub (`main` branch).
2. Open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` automatically builds and deploys `dist/` via `.github/workflows/deploy.yml`.

## Author

[Subramanya KS](https://github.com/SubramanyaKS) · [npm Profile](https://www.npmjs.com/~subramanyaks)

## License

MIT
