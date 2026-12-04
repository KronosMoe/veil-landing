import { motion } from 'framer-motion'
import { Moon, Sun } from '@/assets/icons/veil'
import { useTheme } from '@/hooks/use-theme'
import { toggleTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

export default function ThemeToggle({ className }: { className?: string }) {
  const theme = useTheme()
  const dark = theme === 'dark'
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme'
  const Icon = dark ? Sun : Moon
  return (
    <button
      type="button"
      className={cn('theme-toggle', className)}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <motion.span key={theme} initial={{ rotate: -35, opacity: 0.65 }} animate={{ rotate: 0, opacity: 1 }}>
        <Icon size={17} aria-hidden="true" />
      </motion.span>
    </button>
  )
}
