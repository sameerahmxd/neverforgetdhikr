# NeverForgetDhikr on Vercel

## Release target

Use the existing `neverforgetdhikr` project, `release` branch and `https://neverforgetdhikr.vercel.app` origin. Direct uploads are independent of Git deployments.

## Build and caching

The Vite configuration integrates TanStack Start and Nitro. The default target emits static files and one SSR function under `.vercel/output`. Keep the generated routing and security headers. An SPA rewrite would bypass server rendering. Never cache personalized responses as public HTML.

The manifest retains the root app ID. Standard icons are 192 and 512 px, the separate Android maskable asset is 512 px and the Apple touch icon is 180 px. Workbox revisions update cached artwork after an online visit. Browser and OS launcher caches may refresh later. The 1280 × 640 social banner is served on demand. For GitHub, upload [the banner](public/social-preview.png) under Settings → General → Social preview.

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

1. Review changes against `release`. Check the existing Vercel Git integration, production branch, domains and environment scopes. A connected production branch can deploy on merge.
2. Check the public Supabase configuration below. Keep production data separate from development testing.
3. Use **Other** for the framework preset, Node.js **24.x**, install command `bun install --frozen-lockfile` and build command `npm run build`. Leave the Output Directory override **off**. The generated `.vercel/output/config.json` describes both files and functions. Do not set the output to `dist`, `.output/public` or just the static folder. Do not set `DHIKR_TARGET`, `LOVABLE_SANDBOX`, `DEV_SERVER__PROJECT_PATH` or a conflicting Nitro preset.
4. Validate a preview from the intended revision before publishing. Check production aliases after deployment.
5. Hobby is intended for personal, non-commercial use and remains subject to Vercel's usage limits and Git author permissions. Use a personal Git namespace for private Hobby projects. Use the connected owner's authorized commits. Check eligibility again if moving it to a group. The build uses a single small function, static delivery, no cron jobs and no paid add-ons. Monitor requests, transfer and compute as usage grows.

## Data continuity and rollback

Browser storage belongs to the exact scheme, hostname and port. Reuse the same HTTPS hostname to retain local data in the same browser profile. A new Vercel URL, a different subdomain or a different browser has separate storage. Redirection does not transfer data.

Before changing origins, use **Settings → Backup and restore → Export JSON** on each original device. Keep the backup private. On the new origin use **Restore JSON** and confirm only after exporting any existing destination data. Restore replaces the destination session. Check totals, favorites, personal dhikrs, settings and theme. If the old site lacks export, first make the approved backup-capable app available on the old origin. Keep the old origin accessible until migration is verified. The app still reads `dhikr-app-state-v1`, `-v2`, `-v3` and `dhikr-theme`.

For rollback, restore the last known-good deployment or revert the release commit. Keep the origin stable. Reopen online to pick up the revised worker. If necessary, unregister only the worker and remove its Cache Storage entries after backing up. Avoid clearing site data or LocalStorage.

## Acceptance checks

- Inspect direct loads of `/`, `/library`, `/duas`, `/names`, `/stats` and `/settings`. Verify real HTML in View Source, no hydration or CSP errors, functioning taps, undo and reload persistence. Verify CSP, frame denial and cache headers on the actual Vercel hostname.
- In Chromium's Application panel check manifest icons and worker activation. Test installation from a normal profile on HTTPS. On iOS use Safari's Add to Home Screen. Open the installed app, go offline, load each route directly and confirm a new count survives reload.
- Repeat on an existing profile. Check a second release online so a stale worker or mismatched assets do not prevent startup.

See [TanStack Start on Vercel](https://vercel.com/docs/frameworks/full-stack/tanstack-start), [Build Output API](https://vercel.com/docs/build-output-api), [Git configuration](https://vercel.com/docs/project-configuration/git-configuration), [Hobby plan](https://vercel.com/docs/plans/hobby).

## Optional sign-in and automatic sync

Settings offers Google, email and password, and guest access. Guests keep counting offline. Sign in on the same browser that requested a confirmation or password reset link. The app uses PKCE, persistent sessions and token refresh. Edit the display name or password in Profile. Signing out stops sync and retains the device copy, so avoid shared browsers for private progress.

Choose Start syncing to upload a first copy. On a second device choose Use cloud copy to download it. If independent local counts exist, export JSON before replacing them. After setup, sync runs after changes, on reconnect, on focus and every two minutes while visible and current. Local and remote changes since a shared revision pause sync for a choice. The app never adds two whole backups together. Use Stop syncing to keep both copies independently, or Delete cloud copy to remove the remote data.

- Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in an ignored .env.local file for development and as Vercel build variables. Use the project URL and an active sb_publishable_ key only. Never use a secret key, service-role key, OAuth client secret or database password in Vite variables.
- For project `lhiuscnwzjbbfrbrnwwp`, the private progress migration is already applied. New projects need the SQL migration in supabase/migrations. The table permits access only by the owner. The database changes the revision on each update. Sync checks this revision before overwriting or deleting a record.
- Enable Google and email authentication in Supabase. Google’s authorized redirect URI is `https://lhiuscnwzjbbfrbrnwwp.supabase.co/auth/v1/callback`. Store the Google secret only in the provider settings.
- Set the Supabase Site URL to `https://neverforgetdhikr.vercel.app`. Add `https://neverforgetdhikr.vercel.app/auth/callback` to the redirect allowlist. Add exact trusted preview or local callback URLs when needed. The root also handles a Supabase fallback redirect carrying a code. Avoid wildcards.
- Before a release, run the checks above. Test email confirmation, reset and Google redirects, then opt into sync in two browsers and verify that changes propagate. Do not use production accounts for automated tests.

## Sources, requests and deletion

Use the existing Supabase project and browser variables. Apply migrations in order. The private requests migration requires an administrator with access to Auth tables. Never ship privileged credentials. Run supabase/tests/private_requests.sql with a privileged SQL session on a test project. It creates temporary test identities and rolls back. Confirm anon cannot execute the RPCs or read the queue. Keep dhikr_private outside exposed schemas.

Review dhikr_private.requests with a restricted administrator account in Supabase. Treat all fields and URLs as untrusted. Triage privacy and support separately. Check the submitted ID, Arabic, grade and direct citation before making any correction in Git. Never publish contact data. There are no email notifications or automated publication. Remove resolved personal data consistent with your retention policy. Confirm legal wording, contact routes, provider retention and Indian privacy obligations with counsel.

Account deletion requires two distinct sessions for one user, a ten-minute window and explicit confirmation. Auth, the cloud copy and the user's reports are removed together. Local progress and exported files remain. Existing signed access tokens may remain valid until expiry. Keep foreign keys, live-session checks and RLS intact. Test OAuth on the configured domain with disposable accounts before changing providers. Public information routes are precached. Submissions and account actions require a connection.

## GitHub presentation

In the repository sidebar, edit **About** with the following values.

- **Description** — Remember Allah. Wherever life takes you. An offline-capable dhikr counter with duas, source references and optional progress sync.
- **Website** — https://neverforgetdhikr.vercel.app/
- **Topics** — `dhikr`, `adhkar`, `dua`, `islam`, `pwa`, `react`, `typescript`, `tanstack-start`, `supabase`

Upload [social-preview.png](public/social-preview.png) under **Settings → General → Social preview**. The site uses this file directly for Open Graph and Twitter cards.
