import { cva } from 'class-variance-authority'
import { cn } from '../../../../cn.ts'

export const navButtonVariants = cva('', {
  variants: {
    variant: {
      standard: cn(
        'flex size-8 cursor-pointer items-center justify-center rounded-full text-content',
        'transition-colors duration-(--duration-fast) hover:bg-surface-hover',
      ),
      custom: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})
