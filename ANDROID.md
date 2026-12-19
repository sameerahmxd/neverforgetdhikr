# NeverForgetDhikr for Android

The Capacitor 7 app uses the same React components, religious content, local keys and revision-based sync as the website. Android packages Vite output in the APK. The local origin is HTTPS localhost. It does not load the hosted website or require Nitro, Vercel, a service worker or a network connection to count. A separate Android router build splits route components. Web builds retain TanStack Start SSR and the PWA.

## Install a test build

Open [Android packages](https://github.com/sameerahmxd/neverforgetdhikr/actions/workflows/android.yml) while signed in to GitHub. Select a successful run, download **NeverForgetDhikr-debug**, extract the ZIP and install `app-debug.apk` on a test device. Check the build summary for the guest-only warning before testing sign-in. Artifacts expire.

**Before upgrading, export JSON and keep it private.** Updates preserve the application ID `app.neverforgetdhikr.android`, local origin and storage format. Android requires the same signing certificate for an in-place update. GitHub-hosted debug builds can use different temporary keys. If installation conflicts, avoid uninstalling until you have verified a backup or cloud copy. Uninstalling erases app storage. Website, Android and PWA data may live in different browser or app profiles.

## Local development

Use Node 24, Bun 1.4.5, JDK 21, Android SDK Platform 35 and Build Tools 34.0.0. Set `JAVA_HOME` and `ANDROID_HOME`. The Gradle wrapper is checked in. Minimum SDK is 23 and target SDK is 35. Use a current Android System WebView. Check current Play target requirements before submitting.

```sh
bun install --frozen-lockfile
npm run typecheck
npm run lint
npm test
npm run sync:android
cd android
./gradlew :app:assembleDebug
```

The debug APK is in `android/app/build/outputs/apk/debug/`. Sync again after frontend or Capacitor changes. The Android build uses a temporary route manifest under `.tanstack`. Refresh the tracked route tree with the website build when adding a route. CI uses Google's Maven Central mirror to reduce dependency failures on shared runners.

## Sign-in and cloud copies

1. Reuse the existing Supabase project. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in untracked `.env.local` for local builds and under **GitHub → Settings → Secrets and variables → Actions → Variables** for CI. Both are public client settings embedded at build time. Vercel variables are separate. Missing values leave guest mode available. Rebuild after changes.
2. Keep the web Site URL and callback. Add the Android redirect pattern `app.neverforgetdhikr.android://auth/callback?request=*` to the Supabase Auth redirect allowlist. Check that a real return retains the request parameter. Restrict the wildcard to the request value. Google Cloud should continue using the Supabase HTTPS provider callback `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`. No OAuth secret belongs in Git, the APK or Vite. No Vercel change is required.
3. Android opens Google authorization in the system browser. The app checks the exact destination, one-time request identifier, expiry and code shape before Supabase exchanges the code with the original PKCE verifier. Google requests expire locally in ten minutes and email requests in one hour. Another app can register a custom scheme. PKCE protects the exchange but cannot guarantee delivery. Verified HTTPS App Links would require a stable release certificate and domain association.
4. Open confirmation and recovery links on the originating device. If a flow is interrupted or a deletion confirmation loses its session, restart it. Account deletion requires a fresh session for the same user and explicit confirmation. Never test deletion with real personal data.
5. Sign in and explicitly enable sync. The app saves locally on each change. Automatic checks run after edits, on reconnect or foregrounding and approximately every two minutes while current and visible. Conflicting snapshots pause for a choice. Export both copies before replacing one. Backup JSON covers progress and preferences. It excludes account credentials and private support requests.

## Native behaviour and privacy

- A local Capacitor plugin uses Android view haptics. Both the vibration preference and system settings apply. Exact effects depend on the device.
- AndroidX handles system back. Sheets, focus mode and category details close first. Root back is left to Android for predictive home navigation. There is no custom predictive preview between routes.
- One inset listener keeps content clear of cutouts, bars and the keyboard. Native splash and adaptive icons reuse the black-and-gold tasbih. No extra storage or vibration permission is requested.
- **Export JSON** uses the system document picker. **Restore JSON** uses Capacitor's file chooser and the existing schema validation. **Share JSON** grants temporary read access to a private cache file. The app cleans old shares on a later launch. Recipients may keep copies. Local browser storage and exports are not an encrypted vault.
- Counts survive reload through local persistence. A sudden process kill may interrupt the last write or an open file picker. Navigational overlays and undo history are transient.

## Releases

Pushes to `android-polish` and `android` build debug packages. Only reviewed builds on `android` can produce signed release artifacts. Protect that branch and restrict changes to workflow files. Configure repository Actions secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_STORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD` with the existing upload key. Keep an independent secure backup. Never commit the keystore. The workflow decodes it into runner temporary storage, calls Gradle and removes it on exit.

When all four secrets are present, the **NeverForgetDhikr-release** artifact includes the signed APK and AAB. Missing secrets skip signing. Increment `versionCode` for each distribution. Verify signing identity, account settings and privacy disclosures before release. Nothing is published to Play automatically.

## Device checks still required

Test on the Motorola g57 Power and other supported Android versions, including Android 17 where available. Check cold start, sustained taps, animation frames, accessibility with TalkBack, gesture and three-button back, keyboard, cutouts, all themes, haptic settings, browser cancellation, email and Google redirects, file providers, process death and restart. Exercise two-device offline edits, reconnect, conflict choices and disposable-account deletion. Chromium simulation and APK compilation do not establish physical-device performance or provider authentication.
