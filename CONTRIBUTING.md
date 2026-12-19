# Contributing to NeverForgetDhikr

Start from the latest `release` branch. Create a focused branch and open a pull request targeting `release`. For larger changes, describe the user problem in an issue first. Use [private reporting](SECURITY.md) for vulnerabilities.

## Changes to the app

1. Follow the [local setup](README.md#run-locally). Guest mode is enough for most interface work. Use disposable accounts and an isolated Supabase project for account or database tests.
2. Keep counter presentation in DhikrCounter and the global theme tokens. Keep counting and rotation logic in the store and index route. Retain existing storage keys and content IDs. Add regression tests for migration or sync changes.
3. Check narrow and wide layouts, Arabic direction, keyboard focus, reduced motion and all five themes. For caching changes, test both a fresh install and an existing offline profile after reconnecting.
4. Run the [release checks](README.md#check-and-deploy). Include actual results and limitations in the pull request. Add cropped screenshots using sample data for visible changes. Keep personal data, backups and credentials out of commits and issues.

## Changes to religious content

Use **Report an Error** in the reference panel for private submissions. A GitHub correction issue is public. Include the entry ID, current reference, precise correction and a direct link to the relevant verse or narration. Identify the edition and grading authority when applicable.

Check Arabic, transliteration and meaning independently. Document evidence for the occasion, repetition count and any attributed benefit. Preserve legitimate variations. Flag uncertainty for review and keep personal goals distinct from prescribed practice. Retain attribution and confirm permission to reuse text or artwork. Review the [audit](CONTENT-AUDIT.md) and update it when verification status changes.

A submission does not automatically change published content.
