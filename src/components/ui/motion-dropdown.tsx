import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'
import { Content as RadixContent, SubContent as RadixSubContent } from '@radix-ui/react-dropdown-menu'
import { motion, useReducedMotion } from 'framer-motion'
import { enterTransition } from '@/lib/app/motion'

export {
  CheckboxItem,
  Item,
  ItemIndicator,
  Label,
  Portal,
  RadioGroup,
  RadioItem,
  Root,
  Separator,
  Sub,
  SubTrigger,
  Trigger,
} from '@radix-ui/react-dropdown-menu'

export const Content = forwardRef<ComponentRef<typeof RadixContent>, ComponentPropsWithoutRef<typeof RadixContent>>(
  function Content({ children, ...props }, ref) {
    const reduced = useReducedMotion()
    return (
      <RadixContent {...props} asChild ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={enterTransition}
        >
          {children}
        </motion.div>
      </RadixContent>
    )
  },
)

export const SubContent = forwardRef<
  ComponentRef<typeof RadixSubContent>,
  ComponentPropsWithoutRef<typeof RadixSubContent>
>(function SubContent({ children, ...props }, ref) {
  const reduced = useReducedMotion()
  return (
    <RadixSubContent {...props} asChild ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={enterTransition}
      >
        {children}
      </motion.div>
    </RadixSubContent>
  )
})
