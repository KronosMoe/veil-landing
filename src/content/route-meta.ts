import { CONTACT_PATH, PRIVACY_POLICY_PATH, TERM_OF_SERVICE_PATH } from '../constants/routes'

/** Title and description per indexable route. Read by the pages and by the build step that writes each route's static <head>. */
export const ROUTE_META = {
  [PRIVACY_POLICY_PATH]: {
    title: 'Privacy Notice — Veil',
    description:
      "How Veil collects and protects your personal data under Thailand's Personal Data Protection Act (PDPA) — lawful bases, retention, cross-border transfer, and how to exercise your rights.",
  },
  [TERM_OF_SERVICE_PATH]: {
    title: 'Terms of Service — Veil',
    description:
      'The agreement between you and Veil, in plain English: what the service is, what your account is responsible for, what you may not do, and what we owe each other under Thai law.',
  },
  [CONTACT_PATH]: {
    title: 'Contact — Veil',
    description:
      'Write to Veil about a question, your account, a bug or a privacy request. Email support@veil.in.th or use the form.',
  },
} as const
