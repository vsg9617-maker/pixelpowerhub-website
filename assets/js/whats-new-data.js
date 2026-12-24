/* ======================================================
   WHATS-NEW-DATA.JS
   Single source of truth for the changelog.

   - "highlights": 2-3 short points shown by default in the first-visit
     popup. Keep this SHORT — it's meant to be read in a few seconds.
   - "items": the longer, categorized bullet list. Shown when the user
     taps "Show more" inside the popup itself, and on the dedicated
     /whats-new/ page for anyone who wants to read it in full later.

   The newest entry is what the popup shows. Bumping the version below
   makes the popup appear again for everyone who dismissed an earlier
   one, which is exactly what v2.0 is meant to do.
====================================================== */

const WHATS_NEW_LATEST_VERSION = "v2.0";

const WHATS_NEW_ENTRIES = [
  {
    version: "v2.0",
    date: "December 2026",
    title: "A faster, clearer site built around screen readers",
    highlights: [
      "Every page and every tool went through an accessibility pass: named links, spoken results, visible focus, stronger contrast, one heading per page.",
      "Audio Trimmer accepts MP3, WAV, M4A, AAC, OGG and FLAC, lets you pick the MP3 bitrate, and MP3 export works again.",
      "Blogs now sort and filter, Courses shows what is coming next plus past courses, and the Privacy Policy has been rewritten."
    ],
    items: [
      "Audio Trimmer: MP3 export was broken on the live site because our own security policy blocked the encoder. Fixed, and the encoder now loads only when you actually save an MP3.",
      "Audio Trimmer: accepts MP3, WAV, M4A, AAC, OGG, OPUS and FLAC, plus anything else your browser can play. Stereo recordings export as stereo instead of mono, and a file that cannot be read says so instead of hanging.",
      "Age Calculator: fixed a bug that reported negative days for birthdays at the end of a month (born 31 January, checked on 1 March).",
      "Password Generator and every other tool now report results, errors and progress through a live region, so a screen reader says what happened.",
      "Contact page: the six identical \"Click here\" links now say where each one goes.",
      "WhatsApp registration: form errors are announced, the field that needs fixing takes focus, and the confirmation box is a real dialog that Escape closes.",
      "WhatsApp registration: contrast fixed across the page, with a skip link, a main landmark and a link back to the site.",
      "Blogs: sort and filter at the top, newest first, with reading time on every article.",
      "Courses: a \"Coming soon\" notice for the next batch, and a full list of previous courses with their details.",
      "Privacy Policy: rewritten in full, with the analytics and advertising we actually use named, and an effective date you can see.",
      "Faster: the logo went from 257 KB to 13 KB, links no longer bounce through a redirect, and CSS, JavaScript and images are compressed and cached.",
      "A favicon finally exists, and the 404 page keeps its styling wherever it appears.",
      "FAQs and Terms are now linked from every page instead of being reachable only by typing the address.",
      "The sitemap no longer lists a course page that did not exist, and now includes the real one.",
      "Footer copyright now reads 2024 to 2027."
    ]
  },
  {
    version: "v1.5",
    date: "July 2026",
    title: "Math Master rebuild, real accessibility fixes, and safer File Locker",
    highlights: [
      "Math Master: fixed answer-accuracy bugs, added Guest/saved-profile modes, Hints, and step-by-step Explain.",
      "File Locker: now supports selecting and managing multiple files at once, and no longer fails on large files.",
      "Site-wide: clearer content, a redesigned FAQ page, dark mode, and simpler navigation."
    ],
    items: [
      "Math Master: fixed answer-checking bugs so correct fraction, decimal, and BODMAS answers are no longer marked wrong.",
      "Math Master: difficulty now increases every level instead of feeling identical for long stretches between levels.",
      "Math Master: added Hint and Explain buttons with real, spoken, step-by-step help for the exact question on screen.",
      "Math Master: choose Guest Mode or a saved Profile, change your name anytime with the \"Add Name\" button, and pick from 5 to 100 questions (or Unlimited Practice).",
      "File Locker: you can now select multiple files at once from your device's file picker, with a collapsible list, previews, and remove/remove-all controls.",
      "File Locker: fixed a bug where locking several gigabytes of files together could silently fail — files are now packaged more efficiently and no longer hit that limit.",
      "File Locker: your password is no longer stored anywhere inside the locked file, even in disguised form — a real security improvement.",
      "File Locker: shortened the on-page instructions to a few bullet points, with full steps moved to the User Guide.",
      "Text Analyzer: fixed a bug where word count and \"most repeated word\" gave wrong or empty results for Hindi, Punjabi, and other non-English scripts.",
      "Text Analyzer: added an estimated reading time, and trimmed the on-page instructions — full detail moved to the User Guide.",
      "Homepage clock: fixed a bug where the time froze after the page loaded.",
      "Password Generator now uses your browser's secure random number generator instead of predictable randomness.",
      "Age Calculator: fixed a bug that showed \"365 days\" to your next birthday even on the day itself.",
      "Document Saver tool restored — it was completely broken and has been rebuilt from scratch.",
      "Rewrote About Us, Privacy Policy, Terms & Conditions, and FAQ content in plainer, friendlier language — the facts didn't change, just how clearly we say them.",
      "FAQ page redesigned as an expandable, grouped list that's easier to scan.",
      "Reviewed and updated every tool's User Guide to match all of the above.",
      "Added a light/dark mode toggle, skip-to-content links, and a new Accessibility Statement page.",
      "Simplified navigation: the main menu now goes Home, Tools, Blogs, Courses, About Us — with Privacy Policy, Contact Us, What's New, and Accessibility Statement in the footer.",
      "Fixed a bug where the \"What's New\" popup wasn't announced by screen readers on first open."
    ]
  }
];
