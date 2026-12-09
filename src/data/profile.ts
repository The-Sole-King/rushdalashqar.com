/**
 * Your personal details — the single source of truth.
 * Change something here and it updates the whole site, the /connect card,
 * the downloadable vCard and the search-engine metadata.
 */
export const profile = {
  firstName: 'Rushd',
  lastName: 'Alashqar',
  fullName: 'Rushd Alashqar',
  initials: 'RA',

  /** Short title shown under your name. */
  title: 'Software Developer',
  /** One-line headline for the homepage hero. */
  headline: 'Computer Science student at Western building autonomous systems and AI-powered software.',
  /** 1–2 sentence intro used on /connect and in link previews. */
  shortBio:
    'Fourth-year Computer Science student at Western University. I work on autonomous-vehicle control, AI agents and embedded systems — and I like software that holds up in the real world.',

  /** Very short intro for the /connect card (keep it to ~1 line on a phone). */
  cardBio: 'Autonomous-vehicle control, AI agents and embedded systems.',

  /** Set to false to hide the "open to internships" badge. */
  openToWork: true,
  availability: 'Open to software engineering internships',

  location: 'Ontario, Canada',
  email: 'rshdalashqar@gmail.com',
  /** E.164 format for tel: links and the vCard. */
  phone: '+14374254440',
  phoneDisplay: '+1 (437) 425-4440',

  links: {
    linkedin: 'https://www.linkedin.com/in/rushd-alashqar',
    github: 'https://github.com/The-Sole-King',
  },

  /** Replace this file in /public/resume/ to update your résumé — keep the same name. */
  resumePath: '/resume/Rushd_Alashqar_Resume.pdf',
  resumeDownloadName: 'Rushd_Alashqar_Resume.pdf',

  /** Put a square photo at /public/images/profile.jpg and set this to '/images/profile.jpg'. */
  photo: null as string | null,

  organization: 'Western University',
  siteUrl: 'https://rushdalashqar.com',
} as const;

export type Profile = typeof profile;
