import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '@/hooks/use-language'

export function Spinner({ size = 20, label, className }: { size?: number; label?: string | null; className?: string }) {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const name = label === undefined ? t('กำลังโหลด', 'Loading') : label
  return (
    <motion.svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role={name ? 'status' : undefined}
      aria-label={name ?? undefined}
      aria-hidden={name ? undefined : true}
      animate={reduced ? undefined : { rotate: 360 }}
      transition={{ duration: 0.8, ease: 'linear', repeat: Infinity }}
    >
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </motion.svg>
  )
}
