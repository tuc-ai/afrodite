'use client'

import type { VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC } from 'react'
import { cn } from '../../../../cn.ts'
import { ChevronLeft } from '../../../icon/index.tsx'
import { useDatePicker } from '../../hooks/context.date-picker.hook.tsx'
import { tags } from '../../props.ts'
import { navButtonVariants } from './nav.variants.ts'

export type DatePickerNavPreviousProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof navButtonVariants>

/** Volta um mês. Nome acessível = `labels.previousMonth` do `Root`. */
export const DatePickerNavPrevious: FC<DatePickerNavPreviousProps> = ({
  children,
  className,
  variant,
  ...rest
}) => {
  const { labels, setView } = useDatePicker()

  return (
    <button
      {...rest}
      type="button"
      aria-label={labels.previousMonth}
      onClick={() => setView((v) => new Date(v.getFullYear(), v.getMonth() - 1, 1))}
      data-tag={tags.nav.previous}
      className={cn(navButtonVariants({ variant }), className)}
    >
      {children ?? <ChevronLeft className="size-4" />}
    </button>
  )
}
