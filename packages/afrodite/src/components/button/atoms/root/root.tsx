import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { Slot } from '../../../../slot.tsx'
import { Busy } from '../../../loading/busy.tsx'
import { tags } from '../../props.ts'

export const buttonVariants = cva(
  [
    'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap',
    'border font-semibold text-sm transition-colors duration-(--duration-fast) ease-out',
    'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-55',
    'data-[disabled=true]:pointer-events-none data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-55',
    'data-[state=loading]:pointer-events-none data-[state=loading]:opacity-70',
  ],
  {
    variants: {
      palette: {
        brand: '',
        danger: '',
        success: '',
        warning: '',
        info: '',
        neutral: '',
      },
      appearance: {
        solid: '',
        outline: 'bg-transparent',
        ghost: 'border-transparent bg-transparent',
        link: 'h-auto min-h-0 border-transparent bg-transparent p-0 underline underline-offset-4',
      },
      size: {
        sm: 'h-9 px-3 text-xs',
        md: 'h-11 px-4 text-sm',
        lg: 'h-12 px-6 text-base',
        icon: 'size-11 min-h-0 min-w-11 shrink-0 p-0',
      },
      radius: {
        none: 'rounded-none',
        md: 'rounded-md',
        full: 'rounded-full',
      },
      state: {
        default: '',
        loading: '',
        disabled: '',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    compoundVariants: [
      {
        appearance: 'solid',
        palette: 'brand',
        className: 'border-transparent bg-accent text-content-onaccent hover:bg-accent-hover',
      },
      {
        appearance: 'solid',
        palette: 'danger',
        className: 'border-transparent bg-danger text-content-onaccent hover:opacity-90',
      },
      {
        appearance: 'solid',
        palette: 'success',
        className: 'border-transparent bg-success text-content-onaccent hover:opacity-90',
      },
      {
        appearance: 'solid',
        palette: 'warning',
        className: 'border-transparent bg-warning text-content-onaccent hover:opacity-90',
      },
      {
        appearance: 'solid',
        palette: 'info',
        className: 'border-transparent bg-info text-content-onaccent hover:opacity-90',
      },
      {
        appearance: 'solid',
        palette: 'neutral',
        className: 'border-border bg-surface-raised text-content hover:bg-surface-hover',
      },
      {
        appearance: 'outline',
        palette: ['brand', 'neutral'],
        className: 'border-border-strong text-content hover:bg-surface-hover',
      },
      {
        appearance: 'outline',
        palette: 'danger',
        className: 'border-danger text-danger hover:bg-danger-subtle',
      },
      {
        appearance: 'outline',
        palette: 'success',
        className: 'border-success text-success hover:bg-success-subtle',
      },
      {
        appearance: 'outline',
        palette: 'warning',
        className: 'border-warning text-warning hover:bg-warning-subtle',
      },
      {
        appearance: 'outline',
        palette: 'info',
        className: 'border-info text-info hover:bg-info-subtle',
      },
      {
        appearance: 'ghost',
        palette: ['brand', 'neutral'],
        className: 'text-content hover:bg-surface-hover',
      },
      {
        appearance: 'ghost',
        palette: 'danger',
        className: 'text-danger hover:bg-danger-subtle',
      },
      {
        appearance: 'ghost',
        palette: 'success',
        className: 'text-success hover:bg-success-subtle',
      },
      {
        appearance: 'ghost',
        palette: 'warning',
        className: 'text-warning hover:bg-warning-subtle',
      },
      {
        appearance: 'ghost',
        palette: 'info',
        className: 'text-info hover:bg-info-subtle',
      },
      {
        appearance: 'link',
        palette: ['brand', 'neutral'],
        className: 'text-content hover:text-accent',
      },
      {
        appearance: 'link',
        palette: 'danger',
        className: 'text-danger hover:opacity-80',
      },
      {
        appearance: 'link',
        palette: 'success',
        className: 'text-success hover:opacity-80',
      },
      {
        appearance: 'link',
        palette: 'warning',
        className: 'text-warning hover:opacity-80',
      },
      {
        appearance: 'link',
        palette: 'info',
        className: 'text-info hover:opacity-80',
      },
    ],
    defaultVariants: {
      palette: 'brand',
      appearance: 'solid',
      size: 'md',
      radius: 'md',
      state: 'default',
      fullWidth: false,
    },
  },
)

export type ButtonRootProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    children: ReactNode
    /** @deprecated Ignorado: em `loading` o botão mantém o conteúdo e a espera é o overlay global. */
    pendingLabel?: ReactNode
  }

export const ButtonRoot: FC<ButtonRootProps> = ({
  asChild = false,
  children,
  className,
  palette,
  appearance,
  size,
  radius,
  state = 'default',
  fullWidth,
  pendingLabel: _pendingLabel,
  disabled,
  type = 'button',
  ...rest
}) => {
  const isLoading = state === 'loading'
  const isDisabled = disabled || state === 'disabled' || isLoading
  const Component = asChild ? Slot : 'button'

  return (
    <>
      <Component
        {...rest}
        type={asChild ? undefined : type}
        disabled={asChild ? undefined : isDisabled}
        aria-busy={isLoading || undefined}
        aria-disabled={asChild && isDisabled ? true : rest['aria-disabled']}
        data-disabled={isDisabled ? true : undefined}
        data-state={state}
        data-tag={tags.root}
        className={cn(buttonVariants({ palette, appearance, size, radius, state, fullWidth }), className)}
      >
        {children}
      </Component>
      {isLoading && <Busy />}
    </>
  )
}
