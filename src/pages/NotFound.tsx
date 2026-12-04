import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, FolderOpen } from '@/assets/icons/veil'
import Seo from '@/components/seo'
import EditorialShell from '@/components/layout/editorial-shell'
import { SUPPORT_EMAIL } from '@/content/site'

export default function NotFound() {
  return (
    <EditorialShell>
      <Seo title="Page not found — Veil" description="Find your way back to Veil." path="/404" noIndex />
      <motion.main
        initial={{ opacity: 0.7, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="missing"
        id="main-content"
        tabIndex={-1}
      >
        <FolderOpen size={36} />
        <h1>Page not found</h1>
        <p>This link doesn’t lead to a page on Veil.</p>
        <div>
          <Link to="/" className="editorial-button">
            <ArrowLeft size={16} />
            Back to Veil
          </Link>
          <a className="text-link" href={'mailto:' + SUPPORT_EMAIL}>
            Report a broken link <ArrowUpRight size={16} />
          </a>
        </div>
        <small>Error 404</small>
      </motion.main>
    </EditorialShell>
  )
}
