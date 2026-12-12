import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/hooks/use-language'
import { ArrowLeft, ArrowUpRight, FolderOpen } from '@/assets/icons/veil'
import Seo from '@/components/seo'
import Typography from '@/components/ui/typography'
import { buttonVariants } from '@/components/ui/variants/button.variants'
import { arrive, press } from '@/lib/landing-motion'

const MotionLink = motion.create(Link)
import EditorialShell from '@/components/layout/editorial-shell'
import { SUPPORT_EMAIL } from '@/content/site'

export default function NotFound() {
  const { t } = useLanguage()
  return (
    <EditorialShell>
      <Seo
        title={t('ไม่พบหน้า — Veil', 'Page not found — Veil')}
        description={t('กลับไปยังหน้าแรกของ Veil', 'Find your way back to Veil.')}
        path="/404"
        noIndex
      />
      <motion.main {...arrive} className="missing" id="main-content" tabIndex={-1}>
        <FolderOpen size={36} />
        <Typography variant="h1">{t('ไม่พบหน้า', 'Page not found')}</Typography>
        <p>{t('ลิงก์นี้ไม่ตรงกับหน้าใดในเว็บไซต์ Veil', 'This link doesn’t lead to a page on Veil.')}</p>
        <div>
          <MotionLink to="/" className={buttonVariants({ className: 'gap-2 no-underline' })} {...press}>
            <ArrowLeft size={16} />
            {t('กลับหน้าแรก', 'Back to Veil')}
          </MotionLink>
          <a className="text-link" href={'mailto:' + SUPPORT_EMAIL}>
            {t('แจ้งลิงก์เสีย', 'Report a broken link')} <ArrowUpRight size={16} />
          </a>
        </div>
        <small>{t('ข้อผิดพลาด 404', 'Error 404')}</small>
      </motion.main>
    </EditorialShell>
  )
}
