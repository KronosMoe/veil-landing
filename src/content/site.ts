import type { ChannelType } from '@/assets/icons/veil'

export const APP_URL = 'https://app.veil.in.th'
export const SUPPORT_EMAIL = 'support@veil.in.th'
export const LEGAL_CONTACT = {
  th: {
    name: 'นาย ภูบดินทร์ พูลหน่าย',
    address: ['299/1 ถนนมาลาเบี่ยง ตำบลในเมือง', 'อำเภอเมืองพิษณุโลก จังหวัดพิษณุโลก 65000'],
  },
  en: {
    name: 'Mr. Phubordin Poolnai',
    address: [
      '299/1 Mala Biang Road',
      'Nai Mueang Subdistrict, Mueang Phitsanulok District',
      'Phitsanulok 65000, Thailand',
    ],
  },
} as const
export const SOCIAL = [
  ['Facebook', 'https://facebook.com/veilapp'],
  ['Instagram', 'https://www.instagram.com/veil.in.th'],
] as const

export const CONTACT_TOPICS = [
  'A question about Veil',
  'Signing in or my account',
  'Something is broken',
  'Plans, billing or refunds',
  'A privacy question or data rights request',
  'Feedback',
] as const

/** A recorded loop in public/showcase: `<name>-light` and `<name>-dark`, each a .webm with a .webp poster. */
export type ClipSource = { name: string; label: string; ratio: number }

export const HERO = {
  lines: ['Keep the work', 'with the conversation.'],
  body: 'Work gets scattered across chats, calls and boards, and decisions get lost in between. Veil keeps the people, the talk and the files in one Space, and only asks for your attention when it matters.',
  clip: {
    name: 'hero',
    label: 'Mali, Krit and Sam tracing a checkout fault in the Fieldnorth Space',
    ratio: 1920 / 1200,
  },
}

export const SPACE = {
  title: ['One job,', 'one Space.'],
  body: 'A fault found in chat, drawn on a board and settled on a call usually ends up in three places. A Space keeps all of it in one, so nobody has to retell it.',
  steps: [
    {
      channel: 'chat',
      label: 'Chat',
      text: 'Talk it through where the work is. Share the file, reply in a thread, mention the person who needs to act. Everyone reads the same version. Chats in a Space using MLS are end-to-end encrypted.',
      clip: {
        name: 'space-chat',
        label: 'Three people working out a slow checkout in a thread',
        ratio: 1600 / 1258,
      },
    },
    {
      channel: 'whiteboard',
      label: 'Whiteboard',
      text: 'When words are not enough, sketch it together. Everyone draws on one board at the same time, on a canvas powered by Excalidraw, and the board stays in the Space for whoever picks it up next.',
      clip: { name: 'space-whiteboard', label: 'Krit and Sam drawing the order flow on one board', ratio: 1600 / 1000 },
    },
    {
      channel: 'meeting',
      label: 'Meeting',
      text: 'Then settle it face to face. Voice, video and screen sharing open from the same Space, and media is end-to-end encrypted in Spaces using MLS.',
      clip: { name: 'space-meeting', label: 'A meeting with checkout times shared on screen', ratio: 1600 / 1192 },
    },
  ] satisfies { channel: ChannelType; label: string; text: string; clip: ClipSource }[],
}

export const PRIVATE = {
  title: ['Some talks are', 'just for two.'],
  body: 'Not everything belongs in a channel. Private chats are end-to-end encrypted, and so is a call you start from one, screen sharing included.',
  chat: { name: 'dm-chat', label: 'A private chat between Mali and Krit', ratio: 1600 / 1258 },
  call: { name: 'dm-call', label: 'Mali and Krit on a call while Krit shares the checkout times', ratio: 1600 / 486 },
}

export const INBOX = {
  title: ['An Inbox that', 'asks for less.'],
  body: 'Veil’s Attention-less Inbox keeps the few things that need you in one place and lets everything else wait in its channel. You choose when to catch up, not the app.',
  clip: { name: 'inbox', label: 'Mentions arriving under Attention required on Home', ratio: 1600 / 778 },
  points: [
    { label: 'Attention required', text: 'A mention or a request waits on Home until you deal with it.' },
    {
      label: 'Everything else',
      text: 'Plain messages and reactions stay in their channel. The Space shows an unread dot.',
    },
    { label: 'Your hours', text: 'Set quiet hours, or change notifications for a single Space.' },
  ],
}

export const CHANNELS = {
  title: ['Shape the Space', 'around your work.'],
  body: 'A quick question, a release note and a task list get lost in one long chat. Pick a type for each channel and it brings the tools that work needs. Group channels into categories and choose who can see each one.',
  clip: { name: 'channels', label: 'Mali creating a Blog channel and a Forum channel', ratio: 1280 / 982 },
  /** The kinds of channel that the Space section has not already shown. */
  clips: {
    todo: { name: 'channel-tasks', label: 'Mali moving a launch task to Done', ratio: 1280 / 982 },
    blog: { name: 'channel-blog', label: 'Mali opening a release note', ratio: 1280 / 982 },
    forum: { name: 'channel-forum', label: 'Mali opening a question with an accepted answer', ratio: 1280 / 982 },
  } as Partial<Record<ChannelType, ClipSource>>,
  types: [
    { channel: 'chat', label: 'Chat', text: 'Messages, threads, reactions and files.' },
    { channel: 'meeting', label: 'Meeting', text: 'Voice, video and screen sharing, open whenever you need it.' },
    {
      channel: 'whiteboard',
      label: 'Whiteboard',
      text: 'A shared canvas, powered by Excalidraw, that keeps every sketch.',
    },
    { channel: 'blog', label: 'Blog', text: 'Posts people need to find later, with tags and guidelines.' },
    { channel: 'todo', label: 'Task Board', text: 'Owners, statuses and due dates, on a board or in a table.' },
    { channel: 'forum', label: 'Forum', text: 'Questions with an accepted answer for the next person who asks.' },
  ] satisfies { channel: ChannelType; label: string; text: string }[],
}

export const CROSS_SPACE = {
  title: ['Work with customers,', 'without adding guests.'],
  body: 'Your team talks in one place and the customer waits for an email. Share a channel instead. Their owner connects it from a link, both Spaces see the same conversation, and neither gains any members.',
  spaces: ['Fieldnorth', 'Pantry Lane'],
  channel: 'pantry-lane',
  clip: {
    name: 'crossspace',
    label: 'June from Pantry Lane approving the fix in a channel shared with Fieldnorth',
    ratio: 1600 / 800,
  },
}

export const THEMES = {
  title: ['Your Space,', 'your way.'],
  body: 'Switch between light and dark and choose one of three layout densities. Theme presets and accent options depend on your plan.',
  clip: {
    name: 'theme',
    label: 'Mali switching Veil between the Tidewater, Jade and Ember themes',
    ratio: 1600 / 1000,
  },
  // Swatches sampled from the app's own theme picker.
  themes: [
    ['Tidewater', '#5a7cb6'],
    ['Aurora', '#298f72'],
    ['Dusk', '#944e92'],
    ['Ember', '#b74628'],
    ['Nebula', '#543a9d'],
    ['Citrus', '#7c8216'],
    ['Plum', '#4a154b'],
    ['Tangerine', '#8a3d14'],
    ['Saffron', '#7a5c12'],
    ['Jade', '#1d4a3a'],
    ['Lagoon', '#12406a'],
    ['Garnet', '#6b1220'],
  ],
}

export const APPS = {
  title: ['Keep your tools', 'in the conversation.'],
  body: 'Bring updates from the tools your team already uses into the channel where the work is discussed. Apps never read messages; members choose what to send them.',
  clip: { name: 'webhook', label: 'A deploy update arriving in the launch channel', ratio: 1280 / 1006 },
  names: [
    'GitHub',
    'GitLab',
    'Linear',
    'Notion',
    'Jira',
    'Asana',
    'Trello',
    'Google Drive',
    'Microsoft 365',
    'Dropbox',
    'Google Calendar',
    'Outlook Calendar',
  ],
}
