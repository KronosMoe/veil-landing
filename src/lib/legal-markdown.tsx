import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const INLINE_PATTERN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g

/** Inline pass: bold and links. Everything else is rendered as plain text. */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text
    .split(INLINE_PATTERN)
    .filter((part) => part.length > 0)
    .map((part, index) => {
      const key = `${keyPrefix}-${index}`

      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={key}>{part.slice(2, -2)}</strong>
      }

      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
      if (link) {
        if (link[2].startsWith('/')) {
          return (
            <Link key={key} to={link[2]}>
              {link[1]}
            </Link>
          )
        }
        return (
          <a key={key} href={link[2]}>
            {link[1]}
          </a>
        )
      }

      return <span key={key}>{part}</span>
    })
}

/**
 * A deliberately small Markdown subset — headings, bullet lists, bold and
 * links — so the legal copy stays editable as text without pulling in a parser.
 */
export function renderLegalMarkdown(source: string): ReactNode[] {
  const blocks: ReactNode[] = []
  let bullets: string[] = []

  const flushBullets = () => {
    if (bullets.length === 0) return

    blocks.push(
      <ul key={`ul-${blocks.length}`}>
        {bullets.map((bullet, index) => (
          <li key={bullet}>{renderInline(bullet, `li-${blocks.length}-${index}`)}</li>
        ))}
      </ul>,
    )
    bullets = []
  }

  source
    .trim()
    .split('\n')
    .forEach((rawLine) => {
      const line = rawLine.trim()

      if (line.startsWith('- ')) {
        bullets.push(line.slice(2))
        return
      }

      flushBullets()

      if (line.length === 0) return

      if (line.startsWith('### ')) {
        blocks.push(<h3 key={`h3-${blocks.length}`}>{line.slice(4)}</h3>)
        return
      }

      if (line.startsWith('## ')) {
        blocks.push(<h2 key={`h2-${blocks.length}`}>{line.slice(3)}</h2>)
        return
      }

      blocks.push(<p key={`p-${blocks.length}`}>{renderInline(line, `p-${blocks.length}`)}</p>)
    })

  flushBullets()

  return blocks
}
