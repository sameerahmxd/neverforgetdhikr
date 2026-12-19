<p align="center">
  <img src="public/tasbih-192.png" width="104" height="104" alt="Gold tasbih on black">
</p>
<h1 align="center">NeverForgetDhikr</h1>
<p align="center"><strong>Remember Allah. Wherever life takes you.</strong></p>
<p align="center">
  <a href="https://neverforgetdhikr.vercel.app/">Open the app</a> ·
  <a href="https://github.com/sameerahmxd/neverforgetdhikr/actions/runs/50522689415/artifacts/17323934749">Download Android APK</a> ·
  <a href="https://neverforgetdhikr.vercel.app/sources">Sources</a> ·
  <a href="DEPLOYMENT.md">Deployment</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>
<p align="center"><img src="docs/images/stack.svg" width="430" alt="React 19, TypeScript, TanStack Start and Supabase"></p>

NeverForgetDhikr is a quiet space for daily remembrance. Start a session as a guest, follow a collection of adhkar or read a dua alongside its Arabic text and source notes. Your place stays on your device, even when you lose your connection.

> Those who believe and whose hearts find rest in the remembrance of Allah. Surely, in the remembrance of Allah hearts find rest.
>
> Meaning of [Qur’an 13:28 · Surah Ar-Ra‘d](https://quran.com/13/28)

<p align="center">
  <img src="docs/images/counter.png" width="30%" alt="Counter showing the current dhikr and circular progress">
  <img src="docs/images/library.png" width="30%" alt="Library with search, filters and dhikr packs">
  <img src="docs/images/duas.png" width="30%" alt="Daily duas with Arabic, transliteration and translation">
</p>

## Inside the app

- **Count at your own pace.** Tap to count, swipe between adhkar, undo a tap or enter focus mode. Adjust sound and vibration independently.
- **Build a routine.** Choose a pack, save favourites or create personal adhkar. Review daily goals, streaks and session progress.
- **Read and explore.** Search the library, browse duas and the Names of Allah, and open reference notes where available.
- **Make it comfortable.** Choose from five themes, turn off ambient animation or use your device’s reduced motion preference.
- **Pick up on another device.** Export a JSON backup or sign in with Google or email and password to enable optional sync.

### Android v1.1 · Debug build

Sign in to GitHub, [download the Android ZIP](https://github.com/sameerahmxd/neverforgetdhikr/actions/runs/50522689415/artifacts/17323934749), extract it and install `app-debug.apk`. This test build includes Supabase sign-in and guest mode. The download expires on 19 March 2027.

**Back up your progress before uninstalling.** If Android reports a signing conflict, export your JSON backup from the installed app first.

### Install and use offline

Open the app online and let the service worker finish caching. Choose **Install app** in a supporting browser or **Share → Add to Home Screen** in Safari on iOS. Counting and cached readings work offline. Signing in, syncing, submitting corrections and opening external sources require a connection.

### Privacy and backups

Guest progress lives in browser storage for this specific origin and profile. Before clearing site data or moving devices, use **Settings → Backup and restore → Export JSON**. Keep the file private. Restoring replaces the destination copy.

Supabase handles accounts and optional cloud storage. If two devices edit independently, sync pauses so you can choose which copy to keep. Signing out or deleting an account leaves local progress and exported files on the device. Take care on shared devices.

[Privacy policy](https://neverforgetdhikr.vercel.app/privacy) · [Account deletion](https://neverforgetdhikr.vercel.app/delete-account) · [Security reporting](SECURITY.md)

## Android

The [Android build guide](ANDROID.md) covers installation, local builds, Supabase callbacks and signing. The [GitHub Actions workflow](.github/workflows/android.yml) produces a debug APK with the frontend bundled locally. The Android app adds system back handling, theme-aware bars, native haptics and a private JSON share sheet. Guest use works without cloud settings. Sign-in requires a configured build and provider redirects.

Export your progress before changing APK signing keys or uninstalling. Browser storage and Android app storage are separate.

## How it works

| Layer | Responsibilities |
| --- | --- |
| [Routes](src/routes) | TanStack Start and Router render public HTML and load route modules. Personal state is restored in the browser. |
| [Interface](src/components) | React 19, TypeScript and Tailwind CSS 4 power the counter, reading panels and settings. |
| [Local state](src/lib/dhikr-store.ts) | Session state and progress use [versioned browser storage](src/lib/persistence.ts). |
| [Content](src/lib/catalogue.ts) | Catalogue entries connect readings to [evidence notes](src/lib/evidence.ts) through stable identifiers. |
| [Sync](src/lib/progress-sync.ts) | The client coordinates revisions with Supabase. [SQL migrations](supabase/migrations) define database access controls. |
| [Delivery](vite.config.ts) | Vite builds the application, Nitro produces Vercel output and Workbox caches public pages and assets. |

## Run locally

Use **Node.js 24.x**, Bun with text lockfile support and Git.

```sh
git clone --branch release https://github.com/sameerahmxd/neverforgetdhikr.git
cd neverforgetdhikr
bun install --frozen-lockfile
npm run dev
```

Open the local address printed by Vite. Guest mode requires no Supabase setup.

### Optional account features

For development, use a separate Supabase project. Apply the SQL migrations in order and create an untracked `.env.local` at the repository root.

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_ME
```

Enable email and Google in Supabase Auth. Register the Supabase provider callback with Google and allow the exact local origin followed by `/auth/callback` in Supabase. Restart Vite. Values prefixed with `VITE_` are public. Never place service-role keys, OAuth secrets or database passwords there.

### Check and deploy

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run check:vercel
npm run preview
```

Test offline behaviour against the production preview. For the existing Vercel project use the repository root, **Other**, Node 24.x, the frozen Bun install above and `npm run build`. Leave the output override unset. Configure public variables for the intended environment before building. Verify a preview before releasing from `release`. See the [deployment guide](DEPLOYMENT.md) for callback settings, cache checks and rollback.

## Religious content

A personal counting goal does not establish a Sunnah repetition count. Check the reference panel for the source, grading where applicable and review status. General remembrance and user-created entries are distinct from narrated practices. Translations convey meaning and transliteration can only approximate Arabic pronunciation.

Use **Report an Error** on an entry or [file a public correction](https://github.com/sameerahmxd/neverforgetdhikr/issues/new?template=content_correction.yml) with the entry ID, proposed wording and a direct verse or narration link. Corrections require review before publication. See the [content audit](CONTENT-AUDIT.md) and [verification methodology](https://neverforgetdhikr.vercel.app/sources).

## Roadmap

These are proposed next steps.

- Complete outstanding source reviews and document legitimate wording variants.
- Expand physical-device tests for offline upgrades and installed icon refreshes.
- Explore additional interface languages while preserving the Arabic text.

## Credits

Developed by [Mohammed Sameer](https://github.com/sameerahmxd). See [credits and attribution](https://neverforgetdhikr.vercel.app/credits) for content and project acknowledgements. Contributions are welcome through the [contribution guide](CONTRIBUTING.md).
