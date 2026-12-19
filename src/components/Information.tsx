import { Link } from "@tanstack/react-router";
import { pages } from "@/lib/pages";
import { RequestForm } from "./RequestForm";
import { DeleteAccount } from "./DeleteAccount";

const copy: Record<keyof typeof pages, string[][]> = {
  privacy: [
    [
      "Cookies and local storage",
      "As a guest, your counts, streaks, reading history, favourites, personal text, packs and preferences stay in local browser or Android app storage. These details can reveal religious practice. Anyone with access to this browser profile may see them. The website caches offline files with a service worker. Android bundles them in the app. Their storage is separate. Clearing site data or uninstalling the app can erase progress. We do not use advertising or analytics cookies. External sign-in providers may use cookies. Export a backup before switching devices.",
    ],
    [
      "Accounts and sync",
      "Signing in is optional. Supabase Auth handles email and password or Google OAuth. Google may share your email, name, picture and account identifier. A session is stored in this browser or Android WebView until sign-out or expiry. The app uses session storage during deletion. On Android, Google sign-in opens an external browser. The app keeps a short-lived request identifier and a verification key locally to finish sign-in. When you opt in, sync saves a progress backup to Supabase, including personal text and preferences, and checks for changes while active. Manage sync and cloud copies in Settings. Signing out leaves local progress in place.",
    ],
    [
      "Requests and retention",
      "Private forms send your account ID, timestamp, message, optional email and evidence, and for corrections the reading ID and citation. These are used for review, support and abuse prevention. Account data and requests may remain until removed or your account is deleted. Removing a cloud copy alone leaves your account and reports. Provider logs and backups may persist under provider policies. Exported JSON includes personal readings, settings and progress. Keep files private. Android sharing creates a temporary cache file, cleaned on a later launch after an hour. Files you save or share elsewhere are outside the app’s control.",
    ],
    [
      "Service providers",
      "Vercel serves this site. Vercel, Supabase and sign-in providers can process IP address, device, browser and request information for delivery, security and authentication, possibly outside India. External source links open other sites with their own policies.",
    ],
    [
      "Choices and India",
      "Use Settings to export data, pause sync or remove cloud progress. Use Account Deletion to withdraw from account services. Under India’s Digital Personal Data Protection Act and rules as applicable, you may request access, correction, completion, updating, erasure, consent withdrawal, grievance resolution or nomination through Contact. If applicable, after exhausting grievance remedies you may approach the Data Protection Board of India. Withdrawal does not undo past lawful processing. Under 18? Use guest mode and avoid submitting personal information.",
    ],
  ],
  terms: [
    [
      "Using the app",
      "Use NeverForgetDhikr for personal remembrance. Keep your credentials private. Use account and request features only if you are at least 18 and can agree to these terms. Use of optional cloud features involves processing described in Privacy.",
    ],
    [
      "Your contributions",
      "Retain your rights in your own material. Only enter content you have rights to use and allow it to be stored and processed to provide sync and review. Do not submit spam, unlawful content, passwords or other people’s private details. Do not misuse accounts or interfere with the service.",
    ],
    [
      "Availability",
      "Offline storage, sync, translations and references can have errors or interruptions. Keep independent backups. Third-party sites have separate terms. Mandatory rights under applicable law remain unaffected.",
    ],
  ],
  disclaimer: [
    [
      "A reading aid",
      "This collection is not a fatwa or a religious certification. Consult a qualified scholar for religious rulings and a teacher for pronunciation. Check the cited text in context. A theme or a personal counter goal does not establish a practice, timing or reward.",
    ],
  ],
  about: [
    [
      "Remember Allah. Wherever life takes you.",
      "Count in your browser, build personal collections and return to your daily practice. Use the book beside a reading to examine its wording and evidence. Guest mode works without an account.",
    ],
  ],
  contact: [
    [
      "Private requests",
      "Choose Support for help or Privacy for data requests and grievances. For a specific reading, use Report an Error beside its reference. Requests go to a restricted review queue. Include a contact email if you need a reply.",
    ],
  ],
  "delete-account": [],
  sources: [
    [
      "Reading the evidence",
      "Quran links point to verses on Quran.com. A reading can be an excerpt. Hadith links open numbered reports at Sunnah.com. Check the full text for context and variations. A phrase inside a longer report does not establish a separate ritual.",
    ],
    [
      "How we check",
      "We compare Arabic wording with the cited text, allowing for spelling and vowel marks, then check the report for circumstances, repetitions and benefits. Arabic matching alone cannot verify recitation or translation. Verification here is an editorial check, without independent scholarly certification.",
    ],
    [
      "Labels",
      "Quran identifies scripture. Sahih means sound and Hasan means good according to the named authority. For the two Sahih collections the label follows the compiler’s inclusion. Other gradings follow the linked edition and scholars may differ. Weak reports do not establish a recommendation here. General Dhikr carries no claim of prophetic wording. User Created identifies personal material. Awaiting review means evidence or wording remains unresolved.",
    ],
    [
      "Reading with care",
      "English conveys meaning approximately. Transliteration does not capture every sound, vowel or recitation rule. Themes help discovery. Only the evidence panel describes supported occasions and repetitions. Counter goals are personal.",
    ],
    [
      "Corrections",
      "Open the book and choose Report an Error. Include the relevant verse or narration and suggested change. Reports remain private for manual comparison against source wording and grading. Changes require a reviewed content update.",
    ],
  ],
  credits: [
    [
      "Texts",
      "Quranic readings use Arabic Imlaei text via Quran.com. Hadith citations and grading information link to their collections on Sunnah.com. English renderings and transliterations are reading aids. The linked sites retain rights in their own editions and translations.",
    ],
    [
      "Design and infrastructure",
      "Amiri and Inter via Fontsource (SIL Open Font License), Lucide icons (ISC), React, TanStack, Radix, Supabase and Vercel. Third-party licences remain with the respective packages.",
    ],
  ],
};
export function Information({ page }: { page: keyof typeof pages }) {
  return (
    <main className="page information">
      <Link to="/settings" className="text-primary">
        ← Settings
      </Link>
      <h1 className="text-2xl mt-5">{pages[page]}</h1>
      <p className="text-xs text-muted-foreground mt-2 mb-6">
        Updated {page === "privacy" ? "19" : "18"} December 2026
      </p>
      {copy[page].map(([title, text]) => (
        <section key={title} className="mb-6">
          <h2 className="font-medium mb-2">{title}</h2>
          <p className="text-sm leading-7">{text}</p>
        </section>
      ))}
      {page === "contact" && <RequestForm />}
      {page === "delete-account" && <DeleteAccount />}
      <nav className="mt-8 border-t pt-3 flex flex-wrap gap-x-5 text-sm">
        {(Object.keys(pages) as (keyof typeof pages)[])
          .filter((k) => k !== page)
          .map((k) => (
            <Link className="py-3 underline" key={k} to={`/${k}`}>
              {pages[k]}
            </Link>
          ))}
      </nav>
    </main>
  );
}
