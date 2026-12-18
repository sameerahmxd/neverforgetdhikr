# NeverForgetDhikr

Remember Allah. Wherever life takes you.

Maintained by [Mohammed Sameer](https://github.com/Mohammed-Sameer-Ahmed).

[Open NeverForgetDhikr](https://neverforgetdhikr.vercel.app) · [Deployment guide](DEPLOYMENT.md)

Count dhikr in focus mode, browse the dhikr library, read duas and the Names of Allah, or review your daily progress. Settings include independent sound and vibration controls.

## Installation and data

Open the site online once and allow the offline files to finish downloading. Choose Install app in a supported browser or Share → Add to Home Screen on iOS.

Counts and preferences stay in this browser. The rename keeps the original storage keys and backup format. Browsers keep separate storage for each domain. Before switching domains or devices, open Settings → Backup and restore → Export JSON on the original site. On the new site, choose Restore JSON and verify your totals before clearing any old data. Store the backup privately.

## Development

Use Node.js 24 and Bun. Run these commands from the repository root.

```sh
bun install --frozen-lockfile
npm run dev
```

## Release checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run check:vercel
npm run preview
```

The default build uses Vite, TanStack Start and Nitro to produce Vercel output. See the deployment guide for the offline and security checks.
