import { motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { Check, Copy, Send } from '@/assets/icons/veil'
import Seo from '@/components/seo'
import EditorialShell from '@/components/layout/editorial-shell'
import { CONTACT_PATH } from '@/constants/routes'
import { CONTACT_TOPICS, SOCIAL, SUPPORT_EMAIL } from '@/content/site'

const RISE = { hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } }

// There is no mail backend: the form writes the email and hands it to the visitor's own mail app.
function mailto(form: HTMLFormElement) {
  const field = (name: string) => String(new FormData(form).get(name) ?? '').trim()
  const body = `${field('message')}\n\n${field('name')} <${field('email')}>`
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(field('topic'))}&body=${encodeURIComponent(body)}`
}

export default function Contact() {
  const [opened, setOpened] = useState(false)
  const [copied, setCopied] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.location.href = mailto(event.currentTarget)
    setOpened(true)
  }

  const copy = () => {
    navigator.clipboard?.writeText(SUPPORT_EMAIL).then(
      () => setCopied(true),
      () => setCopied(false),
    )
  }

  return (
    <EditorialShell>
      <Seo
        title="Contact — Veil"
        description="Write to Veil about a question, your account, a bug or a privacy request. Email support@veil.in.th or use the form."
        path={CONTACT_PATH}
      />
      <motion.main
        className="contact"
        id="main-content"
        tabIndex={-1}
        initial="hidden"
        animate="shown"
        transition={{ staggerChildren: 0.08 }}
      >
        <motion.div className="contact-intro" variants={RISE} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
          <h1>Write to Veil</h1>
          <p>
            A question, trouble signing in, something broken or a request about your data. Tell us what happened and we
            will reply to the address you give.
          </p>
          <dl className="contact-ways">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={'mailto:' + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
                <button
                  type="button"
                  className="contact-copy"
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  onClick={copy}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </dd>
            </div>
            {SOCIAL.map(([network, url]) => (
              <div key={network}>
                <dt>{network}</dt>
                <dd>
                  <a href={url} target="_blank" rel="noreferrer">
                    Veil App
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={submit}
          variants={RISE}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-row">
            <label className="field">
              Name
              <input name="name" autoComplete="name" required maxLength={80} />
            </label>
            <label className="field">
              Email
              <input name="email" type="email" autoComplete="email" required maxLength={120} />
            </label>
          </div>
          <fieldset className="topics">
            <legend>What is it about?</legend>
            {CONTACT_TOPICS.map((topic, index) => (
              <label key={topic}>
                <input type="radio" name="topic" value={topic} defaultChecked={index === 0} />
                {topic}
              </label>
            ))}
          </fieldset>
          <label className="field">
            Message
            <textarea name="message" required rows={7} maxLength={1500} />
          </label>
          <div className="contact-send">
            <button type="submit" className="editorial-button">
              <Send size={16} /> Open in your email app
            </button>
            <p>
              Your email app opens with this message addressed to {SUPPORT_EMAIL}. Nothing is sent until you send it
              there.
            </p>
          </div>
          {opened && (
            <p role="status" className="contact-status">
              <Check size={16} /> If no email app opened, copy the address above and write to us from any account.
            </p>
          )}
        </motion.form>
      </motion.main>
    </EditorialShell>
  )
}
