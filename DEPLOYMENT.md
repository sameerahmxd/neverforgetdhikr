# NeverForgetDhikr on Vercel

## Release target

The application uses the existing Vercel project renamed to `neverforgetdhikr`. The preferred production hostname is `neverforgetdhikr.vercel.app`. The original GitLab repository is retained. Direct source deployments are independent of Git-based auto-deployment.

## What changed

- The Lovable Vite wrapper already registers React, Tailwind, TanStack Start and Nitro. The default build now selects Nitro's Vercel preset. The existing `src/server.ts` entry still streams server-rendered pages and handles errors. The six routes use one Node.js 24 function. Nitro writes Vercel Build Output API v3 files under `.vercel/output`. Vercel serves the static files first and routes remaining requests to the function. An SPA rewrite would break direct page rendering.
- Lovable sandbox builds and the explicit Cloudflare build still use `cloudflare-module`, `wrangler.jsonc` and `.output/public`. Vite selects the corresponding Workbox destination. The Lovable template metadata stays intact. Generated Vercel files are excluded from Git, formatting and lint.
- The Bun lockfile now resolves through the public npm registry. TanStack Start 1.168.60 fixes the Vercel security block. React Router 1.170.41 and the router plugin 1.168.42 match that release. No new service, dependency, environment secret, database or account is needed by the app.
- The root no longer initializes an unused React Query provider. The CSS bundles WOFF2 for Amiri Arabic, Inter Latin and Latin Extended, and Cormorant Garamond Latin and Latin Extended. The head preloads Amiri. Other scripts remain split by route. The main client chunk went from 138.60 to 135.79 kB gzipped and the final Workbox manifest from 1,318.02 to 1,158.71 KiB in local builds. These measurements describe the generated files.
- The manifest has a stable root ID, standalone launch, theme colors and real 192 and 512 px PNG icons. The 512 px file was a JPEG with a PNG extension. Apple touch devices use the 192 px PNG. Workbox precaches six public HTML shells, icons, fonts and hashed assets. A completed online visit is required before offline use. The service worker intentionally skips embedded and Lovable preview contexts.
- Vercel output rules set HSTS, MIME sniffing protection, frame denial, referrer policy and permissions restrictions. Hashed assets use immutable caching. The manifest and service worker must revalidate. The production Vercel SSR handler creates a fresh CSP nonce for each network response. TanStack carries it through the streamed scripts and hydration. Inline styles support component layout and progress display. The error page uses a standard retry link. Test in a top-level tab because the production policy blocks framing.
- The storage module and all religious data are unchanged. Personal state is loaded on the client after SSR. Keep that boundary if adding new features. Personalized server responses must never be put in the public shell cache.

## Local verification

Use Node.js 24.x and Bun with text lockfile support. The clean install was verified with Bun 1.4.5. Run from the repository root.

```sh
bun install --frozen-lockfile
npm run typecheck
npm run lint
npm test
npm run build
npm run check:vercel
npm run preview -- --host 127.0.0.1 --port 4193
```

The preview runs Nitro's emitted handler with the bundled srvx tool and static directory. Open http://127.0.0.1:4193 in a regular browser profile. The preview does not simulate the Vercel CDN. The check script reads generated edge rules and function metadata, renders every page, checks script nonces and verifies manifest icons and offline assets. It does not publish files.

For the separate Cloudflare path use `npm run build:cloudflare` followed by `npm run preview:cloudflare` in a POSIX shell. Use `npm run dev` for editing. Service worker tests require a production build.

## Release procedure after approval

1. Review the branch diff against the intended base. The current GitLab default branch may predate the reliability changes. Back up user data as described below. Merge the approved changes into the intended production branch only when ready to release.
2. In a personal Vercel Hobby account, connect the personal repository and select the repository root. For an existing project check the Git integration, production branch, domain, and dashboard build overrides first. A merge to a connected production branch can start a build immediately.
3. Use **Other** for the framework preset, Node.js **24.x**, install command `bun install --frozen-lockfile` and build command `npm run build`. Leave the Output Directory override **off**. The generated `.vercel/output/config.json` describes both files and functions. Do not set the output to `dist`, `.output/public` or just the static folder. Do not set `DHIKR_TARGET`, `LOVABLE_SANDBOX`, `DEV_SERVER__PROJECT_PATH` or a conflicting Nitro preset.
4. Where possible validate an approved preview on a separate non-production branch before promoting it. The original deployment/vercel-hobby branch has automatic deployments disabled. Verify the preview's commit SHA, then check the production branch and aliases before any promotion.
5. Hobby is intended for personal, non-commercial use and remains subject to Vercel's usage limits and Git author permissions. Use a personal Git namespace for private Hobby projects. Use the connected owner's authorized commits. Check eligibility again if moving it to a group. The build uses a single small function, static delivery, no cron jobs and no paid add-ons. Monitor requests, transfer and compute as usage grows.

## Data continuity and rollback

Browser storage belongs to the exact scheme, hostname and port. Reuse the same HTTPS hostname to retain local data in the same browser profile. A new Vercel URL, a different subdomain or a different browser has separate storage. Redirection does not transfer data.

Before changing origins, use **Settings → Backup and restore → Export JSON** on each original device. Keep the backup private. On the new origin use **Restore JSON** and confirm only after exporting any existing destination data. Restore replaces the destination session. Check totals, favorites, personal dhikrs, settings and theme. If the old site lacks export, first make the approved backup-capable app available on the old origin. Keep the old origin accessible until migration is verified. The app still reads `dhikr-app-state-v1`, `-v2`, `-v3` and `dhikr-theme`.

For rollback, restore the last known-good deployment or revert the release commit. Keep the origin stable. Reopen online to pick up the revised worker. If necessary, unregister only the worker and remove its Cache Storage entries after backing up. Avoid clearing site data or LocalStorage.

## Acceptance checks

- Inspect direct loads of `/`, `/library`, `/duas`, `/names`, `/stats` and `/settings`. Verify real HTML in View Source, no hydration or CSP errors, functioning taps, undo and reload persistence. Verify CSP, frame denial and cache headers on the actual Vercel hostname.
- In Chromium's Application panel check manifest icons and worker activation. Test installation from a normal profile on HTTPS. On iOS use Safari's Add to Home Screen. Open the installed app, go offline, load each route directly and confirm a new count survives reload.
- Repeat on an existing profile. Check a second release online so a stale worker or mismatched assets do not prevent startup.

Local checks passed for both build targets, TypeScript, 14 regression tests, all six SSR pages, Chromium manifest and installability checks, offline navigation and counting, and hydration with sample v1–v3 storage. Lint reported six existing React Fast Refresh warnings and zero errors. Build tools also reported non-blocking dependency and browser-data warnings. Live Vercel headers, account limits and physical-device installation still need verification after approval.

See [TanStack Start on Vercel](https://vercel.com/docs/frameworks/full-stack/tanstack-start), [Build Output API](https://vercel.com/docs/build-output-api), [Git configuration](https://vercel.com/docs/project-configuration/git-configuration), [Hobby plan](https://vercel.com/docs/plans/hobby).

## Optional sign-in and automatic sync

Settings offers Google, email and password, and guest access. Guests keep counting offline. Sign in on the same browser that requested a confirmation or password reset link. The app uses PKCE, persistent sessions and token refresh. Edit the display name or password in Profile. Signing out stops sync and retains the device copy, so avoid shared browsers for private progress.

Choose Start syncing to upload a first copy. On a second device choose Use cloud copy to download it. If independent local counts exist, export JSON before replacing them. After setup, sync runs after changes, on reconnect, on focus and every 30 seconds while visible. Local and remote changes since a shared revision pause sync for a choice. The app never adds two whole backups together. Use Stop syncing to keep both copies independently, or Delete cloud copy to remove the remote data.

- Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in an ignored .env.local file for development and as Vercel build variables. Use the project URL and an active sb_publishable_ key only. Never use a secret key, service-role key, OAuth client secret or database password in Vite variables.
- For project `lhiuscnwzjbbfrbrnwwp`, the private progress migration is already applied. New projects need the SQL migration in supabase/migrations. The table permits access only by the owner. The database changes the revision on each update. Sync checks this revision before overwriting or deleting a record.
- Enable Google and email authentication in Supabase. Google’s authorized redirect URI is `https://lhiuscnwzjbbfrbrnwwp.supabase.co/auth/v1/callback`. Store the Google secret only in the provider settings.
- Set the Supabase Site URL to `https://neverforgetdhikr.vercel.app`. Add `https://neverforgetdhikr.vercel.app/auth/callback` to the redirect allowlist. Add exact trusted preview or local callback URLs when needed. The root also handles a Supabase fallback redirect carrying a code. Avoid wildcards.
- Before a release, run the checks above. Test email confirmation, reset and Google redirects, then opt into sync in two browsers and verify that changes propagate. Do not use production accounts for automated tests.

## Sources, requests and deletion

Use the existing Supabase project and browser variables. Apply migrations in order. The private requests migration requires an administrator with access to Auth tables. Never ship privileged credentials. Run supabase/tests/private_requests.sql with a privileged SQL session on a test project. It creates temporary test identities and rolls back. Confirm anon cannot execute the RPCs or read the queue. Keep dhikr_private outside exposed schemas.

Review dhikr_private.requests with a restricted administrator account in Supabase. Treat all fields and URLs as untrusted. Triage privacy and support separately. Check the submitted ID, Arabic, grade and direct citation before making any correction in Git. Never publish contact data. There are no email notifications or automated publication. Remove resolved personal data consistent with your retention policy. Confirm legal wording, contact routes, provider retention and Indian privacy obligations with counsel.

Account deletion requires two distinct sessions for one user, a ten-minute window and explicit confirmation. Auth, the cloud copy and the user's reports are removed together. Local progress and exported files remain. Existing signed access tokens may remain valid until expiry. Keep foreign keys, live-session checks and RLS intact. Test OAuth on the configured domain with disposable accounts before changing providers. Public information routes are precached. Submissions and account actions require a connection.
