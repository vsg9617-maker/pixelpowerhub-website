/* ======================================================
   WHATS-NEW-DATA.JS
   Single source of truth for the changelog.

   - "highlights": 2-3 short points shown by default in the first-visit
     popup. Keep this SHORT — it's meant to be read in a few seconds.
   - "items": the longer, categorized bullet list. Shown when the user
     taps "Show more" inside the popup itself, and on the dedicated
     /whats-new/ page for anyone who wants to read it in full later.
====================================================== */

const WHATS_NEW_LATEST_VERSION = "v1.7";

const WHATS_NEW_ENTRIES = [
  {
    version: "v1.7",
    date: "September 2026",
    title: "Stopwatch tool, Math Master improvements, and birthday celebration",
    highlights: [
      "New Stopwatch tool with lap timing, millisecond precision, and keyboard shortcuts.",
      "Math Master: improved answer accuracy, fraction input support, and shorter labels.",
      "Groups: fixed automatic location detection, and a Happy 2nd Birthday greeting!"
    ],
    items: [
      "Added a new Stopwatch tool with lap timing, millisecond precision, CSV export, and full keyboard support.",
      "Math Master: changed the level input from a spin box to a normal text box for easier mobile typing.",
      "Math Master: you can now enter fraction answers like 1/2 instead of converting to decimals first.",
      "Math Master: improved answer-checking accuracy for decimals and fractions.",
      "Math Master: shortened on-page labels and hints — full details moved to the User Guide.",
      "Math Master: added aria-labels to all select and input controls for better screen reader support.",
      "Groups: fixed automatic location detection — the reverse geocoding now uses correct browser headers.",
      "Groups: improved country and state matching for auto-detected locations.",
      "Shortened long labels in Text Analyzer and Document Saver.",
      "Added a Happy 2nd Birthday Pixel Power Hub greeting to the homepage (available for 48 hours).",
      "Updated the User Guide with shortened how-to-use steps for every tool, including the new Stopwatch.",
      "Changed website version to 1.7."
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
