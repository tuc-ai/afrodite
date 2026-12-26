import { cva, type VariantProps } from 'class-variance-authority'
import type { FC, HTMLAttributes } from 'react'
import { cn } from '../../../../cn.ts'
import { tags } from '../../props.ts'

const variants = cva('absolute top-[21px] h-0.5 transition-colors duration-(--duration-slow)', {
  variants: {
    /** Metade da coluna que o traço ocupa: até o passo anterior (`start`) ou o próximo (`end`). */
    side: {
      start: 'right-1/2 left-0',
      end: 'right-0 left-1/2',
    },
    done: {
      true: 'bg-accent',
      false: 'bg-border',
    },
  },
  defaultVariants: { done: false },
})

type ConnectorVariants = VariantProps<typeof variants>

export type StepperConnectorProps = HTMLAttributes<HTMLSpanElement> &
  Omit<ConnectorVariants, 'side'> & {
    side: NonNullable<ConnectorVariants['side']>
  }

/** Traço decorativo entre círculos; `done` pinta o trecho já percorrido. */
export const StepperConnector: FC<StepperConnectorProps> = ({ className, side, done, ...rest }) => (
  <span
    {...rest}
    aria-hidden="true"
    data-tag={tags.connector}
    className={cn(variants({ side, done }), className)}
  />
)
