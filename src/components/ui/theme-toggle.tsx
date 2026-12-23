import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from '@/assets/icons/veil'
import { useLanguage } from '@/hooks/use-language'
import { useTheme } from '@/hooks/use-theme'
import { toggleTheme } from '@/lib/theme'
import { MotionButton } from './animated-controls'
import { press } from '@/lib/landing-motion'
import { cn } from '@/lib/utils'

export default function ThemeToggle({ className }: { className?: string }) {
  const { t } = useLanguage()
  const theme = useTheme()
  const reduced = useReducedMotion()
  const dark = theme === 'dark'
  const label = dark
    ? t('เปลี่ยนเป็นธีมสว่าง', 'Switch to light theme')
    : t('เปลี่ยนเป็นธีมมืด', 'Switch to dark theme')
  const Icon = dark ? Sun : Moon
  return (
    <MotionButton
      size="icon"
      variant="blend"
      color="secondary"
      {...press}
      type="button"
      className={cn('theme-toggle', className)}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={theme}
          initial={{ rotate: reduced ? 0 : -20, opacity: 0.4 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Icon size={17} aria-hidden="true" />
        </motion.span>
      </AnimatePresence>
    </MotionButton>
  )
}
