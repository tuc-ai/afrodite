'use client'

import type { VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { ChevronRight } from '../../../icon/index.tsx'
import { useDatePicker } from '../../hooks/context.date-picker.hook.tsx'
import { tags } from '../../props.ts'
import { navButtonVariants } from './nav.variants.ts'

export type DatePickerNavNextProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof navButtonVariants>

/** Avança um mês. Nome acessível = `labels.nextMonth` do `Root`. */
export const DatePickerNavNext: FC<DatePickerNavNextProps> = ({ children, className, variant, ...rest }) => {
  const { labels, setView } = useDatePicker()

  return (
    <button
      {...rest}
      type="button"
      aria-label={labels.nextMonth}
      onClick={() => setView((v) => new Date(v.getFullYear(), v.getMonth() + 1, 1))}
      data-tag={tags.nav.next}
      className={cn(navButtonVariants({ variant }), className)}
    >
      {children ?? <ChevronRight className="size-4" />}
    </button>
  )
}
