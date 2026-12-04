import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, ChevronDown, LockKeyhole } from '@/assets/icons/veil'
import EditorialShell from '@/components/layout/editorial-shell'
import { FAQS } from '@/content/faq'
import { APP_URL, SUPPORT_EMAIL } from '@/content/site'
import { PRIVACY_POLICY_PATH } from '@/constants/routes'
import ProductGallery from './product-gallery'
import '@/styles/veil-landing.css'

const studio = [
  {
    file: 'chat',
    label: 'Chat',
    channel: 'chat',
    description:
      'Mali shares an invitation proof in Print room. Everyone can discuss the same version where it was posted.',
  },
  {
    file: 'meeting',
    label: 'Meeting',
    channel: 'meeting',
    description:
      'Open the studio meeting to talk it through. Voice, video and screen sharing give the team a place to review the proof together.',
  },
] as const
const work = [
  {
    file: 'whiteboard',
    label: 'Whiteboards',
    channel: 'whiteboard',
    description:
      'Sketch the steps for Open Studio together. The board stays in the Space so the next person can pick up the idea.',
  },
  {
    file: 'threads',
    label: 'Threads',
    channel: 'thread',
    description:
      'Take the print-proof discussion into a thread. The main chat stays readable and the replies stay together.',
  },
  {
    file: 'forum',
    label: 'Q&A',
    channel: 'forum',
    description:
      'Ask which stock to print on. An accepted answer gives the next person a place to find the specification.',
  },
  {
    file: 'board',
    label: 'Task boards',
    channel: 'todo',
    description: 'Give the proof a deadline and an owner. Track the work through statuses on a board or in a table.',
  },
  {
    file: 'blog',
    label: 'Announcements',
    channel: 'blog',
    description: 'Publish the final studio schedule where everyone can find it long after the chat moves on.',
  },
  {
    file: 'calendar',
    label: 'Calendar & events',
    description: 'See upcoming tasks and Space events together so the team can plan around the next deadline.',
  },
] as const
const personal = [
  {
    file: 'files',
    label: 'Files',
    description: 'Return to the attachment you saved, grouped by its original Space and channel.',
  },
  {
    file: 'tasks',
    label: 'My Tasks',
    description: 'Bring your personal tasks and assigned Space work into view, with status, priority and due dates.',
  },
  {
    file: 'search',
    label: 'Global search',
    description:
      'Search for people, Spaces, channels, tasks and saved files when you remember what you need but not where it lives.',
  },
  {
    file: 'people',
    label: 'People',
    description: 'Find someone through your shared Spaces, save a favorite, or start a private conversation.',
  },
] as const
const appearance = [
  {
    file: 'inbox-light',
    label: 'Light',
    description: 'Home brings mentions, replies, upcoming work and recent activity together in one view.',
  },
  {
    file: 'inbox-dark',
    label: 'Dark',
    description:
      'Check what needs attention in dark mode. Notification preferences and quiet hours let you choose when it interrupts you.',
  },
  {
    file: 'inbox-custom',
    label: 'Custom',
    description: 'Choose an accent, theme and interface density that feel comfortable for the way you work.',
  },
] as const
const management = [
  {
    file: 'members',
    label: 'Members & access',
    description:
      'Invite people, assign roles and choose who can read or manage each channel. Share an individual channel with a partner Space when you work together.',
  },
  {
    file: 'apps',
    label: 'Apps & webhooks',
    description:
      'Bring a pull request or a shared document into a conversation. Route webhook updates to the channel where someone can act on them.',
  },
  {
    file: 'insights',
    label: 'Space insights',
    description:
      'On the Team plan, see when people join and which channels are active. Moderators can also review reports, bans and the audit history in Space settings.',
  },
] as const
const reveal = {
  initial: { opacity: 0.78, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.55 },
}

export default function VeilLanding() {
  return (
    <EditorialShell className="landing-site">
      <main id="main-content" tabIndex={-1} className="home">
        <section className="hero" id="why">
          <div className="chapter-head">
            <h1>
              {['Keep the work', 'with the conversation.'].map((line, i) => (
                <span className="headline-line" key={line}>
                  <motion.span
                    initial={{ y: '80%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <div>
              <p>
                In Veil, your group can go from a chat to a call, a sketch or an assigned task in the same Space. Come
                back tomorrow and the decisions, files and people are still together.
              </p>
              <div className="hero-actions">
                <a href={APP_URL} className="editorial-button">
                  Open Veil <ArrowUpRight size={16} />
                </a>
                <a href="#experience">
                  Explore the tools <ArrowDown size={15} />
                </a>
              </div>
            </div>
          </div>
          <div id="spaces">
            <ProductGallery opening label="Inside Studio North · Sample Space" screens={studio} />
          </div>
        </section>
        <section className="chapter" id="experience">
          <motion.div {...reveal} className="chapter-head">
            <h2>
              From the first sketch
              <br />
              to the final decision.
            </h2>
            <p>
              Give each part of the project a home. Start with the channels you need today and add more as the work
              grows.
            </p>
          </motion.div>
          <ProductGallery label="Inside the Space" screens={work} />
        </section>
        <section className="chapter charcoal" id="attention">
          <motion.div {...reveal} className="chapter-head">
            <h2>
              Catch up on what
              <br />
              needs you.
            </h2>
            <p>
              Start with the mention that needs a reply or the task that’s due today. The rest of the conversation will
              still be there.
            </p>
          </motion.div>
          <ProductGallery label="Home & appearance" screens={appearance} />
        </section>
        <section className="chapter" id="discover">
          <motion.div {...reveal} className="chapter-head">
            <h2>
              Find the file.
              <br />
              Find your people.
            </h2>
            <p>
              A good idea can outlive its chat. Save the attachment, look up a collaborator, or follow the task back to
              the Space it came from.
            </p>
          </motion.div>
          <ProductGallery label="Your personal workspace" screens={personal} />
        </section>
        <section className="chapter space-ops" id="manage">
          <motion.div {...reveal} className="chapter-head">
            <h2>
              Run the Space
              <br />
              your way.
            </h2>
            <p>
              Give a small group somewhere to meet, or set up a shared workspace with clear responsibilities as more
              people join.
            </p>
          </motion.div>
          <ProductGallery label="Space settings" screens={management} />
        </section>
        <motion.section {...reveal} className="privacy-band" id="privacy">
          <LockKeyhole size={34} />
          <div>
            <h2>Private conversations</h2>
            <p>Veil uses end-to-end encryption for private chats.</p>
          </div>
          <Link to={PRIVACY_POLICY_PATH}>
            Privacy notice <ArrowUpRight size={16} />
          </Link>
        </motion.section>
        <motion.section {...reveal} className="faq-band">
          <div>
            <h2>Questions about Veil</h2>
            <a href={'mailto:' + SUPPORT_EMAIL}>
              Ask a person <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="questions">
            {FAQS.map(({ q, a }) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown size={18} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </motion.section>
        <section className="closing" id="begin">
          <motion.h2 {...reveal}>Start your Space.</motion.h2>
          <a href={APP_URL} className="editorial-button">
            Open Veil <ArrowUpRight size={18} />
          </a>
        </section>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          })}
        </script>
      </main>
    </EditorialShell>
  )
}
