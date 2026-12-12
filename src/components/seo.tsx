import { useLanguage } from '@/hooks/use-language'

type Props = {
  title: string
  description: string
  /** Path only, e.g. "/privacy-policy". Joined onto the production origin. */
  path: string
  noIndex?: boolean
}

const ORIGIN = 'https://veil.in.th'

/**
 * Per-route document metadata. React 19 hoists title/meta/link rendered
 * anywhere in the tree into <head>, so no helmet library is needed.
 */
export default function Seo({ title, description, path, noIndex = false }: Props) {
  const { language } = useLanguage()
  const imageAlt =
    language === 'th'
      ? 'พื้นที่ทำงาน Veil ที่มีช่องแชท ประชุม ไวท์บอร์ด และงาน'
      : 'A Veil Space with channels for chat, meetings, whiteboards and tasks.'
  const url = ORIGIN + path

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {!noIndex && <link rel="canonical" href={url} />}
      <meta name="robots" content={noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <meta property="og:locale" content={language === 'th' ? 'th_TH' : 'en_US'} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </>
  )
}
