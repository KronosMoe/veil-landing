import { Link, useParams } from 'react-router-dom'
import EditorialShell from '@/components/layout/editorial-shell'
import Seo from '@/components/seo'
import { useLanguage } from '@/hooks/use-language'
import NotFound from './NotFound'

const posts = import.meta.glob<string>('../content/releases/*.md', { eager: true, query: '?raw', import: 'default' })
const versions = Object.keys(posts)
  .map((path) => path.match(/\/(\d+\.\d+\.\d+)\.en\.md$/)?.[1])
  .filter((value): value is string => !!value && !!posts[`../content/releases/${value}.th.md`])
  .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))

export default function Releases() {
  const { language, t } = useLanguage()
  const { version } = useParams()
  if (version && !versions.includes(version)) return <NotFound />
  const title = version ? 'Veil ' + version : t('อัปเดต Veil', 'Veil release notes')
  const description = t(
    'ฟีเจอร์ใหม่และการแก้ไขใน Veil แต่ละเวอร์ชัน',
    'New features and fixes in each stable release of Veil.',
  )
  return (
    <EditorialShell>
      <Seo title={title} description={description} path={version ? '/blog/releases/' + version : '/blog/releases'} />
      <main className="mx-auto min-h-[65vh] max-w-3xl px-6 pt-36 pb-24">
        {version && <Link to="/blog/releases">← {t('อัปเดตทั้งหมด', 'All releases')}</Link>}
        <h1 className="my-6 text-5xl font-semibold tracking-tight">{title}</h1>
        {!version && (
          <p>
            {versions.length
              ? description
              : t(
                  'เมื่อ Veil เปิดตัวเวอร์ชันแรก เราจะรวบรวมรายละเอียดไว้ที่นี่',
                  'The first stable release notes will appear here.',
                )}
          </p>
        )}
        {(version ? [version] : versions).map((id) => {
          const [headline, ...lines] = posts[`../content/releases/${id}.${language}.md`].trim().split(/\r?\n/)
          return (
            <article key={id} className="mt-10 border-t border-[var(--line)] pt-6">
              {!version && <span className="text-sm text-[var(--muted)]">Veil {id}</span>}
              <h2 className="my-3 text-2xl font-semibold">
                <Link to={'/blog/releases/' + id}>{headline.replace(/^# /, '')}</Link>
              </h2>
              {version &&
                lines.map((line, i) =>
                  line.startsWith('## ') ? (
                    <h3 className="mt-8 text-xl font-semibold" key={i}>
                      {line.slice(3)}
                    </h3>
                  ) : (
                    line && (
                      <p className="mt-3 leading-7" key={i}>
                        {line.replace(/^- /, '• ')}
                      </p>
                    )
                  ),
                )}
            </article>
          )
        })}
      </main>
    </EditorialShell>
  )
}
