import { motion, type HTMLMotionProps } from 'framer-motion'
import Button from './button'
import { ButtonGroupItem } from './button-group'
import { Card } from './card'
import { Input } from './input'
import { TextArea } from './textarea'
import { buttonVariants, type ButtonColor } from './variants/button.variants'
import { cn } from '@/lib/utils'

export const MotionButton = motion.create(Button)
export const MotionSegment = motion.create(ButtonGroupItem)
export const MotionCard = motion.create(Card)
export const MotionInput = motion.create(Input)
export const MotionTextArea = motion.create(TextArea)

export function ActionLink({ className, color = 'primary', ...props }: HTMLMotionProps<'a'> & { color?: ButtonColor }) {
  return (
    <motion.a
      {...props}
      whileTap={{ opacity: 0.88 }}
      className={cn(buttonVariants({ color }), 'editorial-button gap-2 no-underline', className)}
    />
  )
}
