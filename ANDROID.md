# Android debug build

The `android` branch packages the existing app as `app.neverforgetdhikr.android`. It loads local files from `dist/android` through Capacitor. The Android entry uses the checked-in TanStack route tree without Nitro, document hydration or a service worker. Run the normal website build to refresh the route tree if you add routes. The default website build and hosting configuration are unchanged.

## Get the APK

Push to `android` and open the [Android debug APK runs](https://github.com/sameerahmxd/neverforgetdhikr/actions/workflows/android.yml?query=branch%3Aandroid). Sign in to GitHub, open a successful run and download **NeverForgetDhikr-debug** under Artifacts. Extract `app-debug.apk` before installing. Use a test device with an up-to-date Android System WebView.

For a local build use Node 24, Bun 1.4.5, JDK 21 and Android SDK Platform 35 with Build Tools 34.0.0. Set `JAVA_HOME` and `ANDROID_HOME`, then run from the repository root.

```sh
bun install --frozen-lockfile
npm run sync:android
cd android
./gradlew :app:assembleDebug
```

The output is `android/app/build/outputs/apk/debug/app-debug.apk`. Run sync after changing frontend files. Debug signing keys can differ across machines and CI runs. Export your JSON backup before uninstalling to resolve a signature mismatch. Uninstalling clears app storage. This build is for testing only.

## Scope

- Guest counting works without cloud configuration. WebView storage is separate from browser and installed PWA data. Use the existing backup tools or configured sync to transfer progress after testing on your device.
- To include account features, set the public `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as GitHub Actions repository variables or in local `.env.local` before building. Vercel settings do not carry over. Never bundle service-role keys or OAuth secrets.
- Email/password sign-in for confirmed accounts and sync use the web client when configured. No native OAuth browser handoff, app links or callback handling were added. Google sign-in, confirmation and password reset redirects may fail or finish in the external browser.
- No native plugins were added for haptics, file downloads or sharing. WebView support varies. Test these features and system back navigation on a device before relying on them.
