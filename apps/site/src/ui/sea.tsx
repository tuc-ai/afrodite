import type { CSSProperties } from 'react'

/** Rises and falls of one half, from 0 (trough) to 1 (crest). Every joint is flat, so the line never breaks. */
const profile = [0.1, 0.85, 0.3, 1, 0, 0.65, 0.2, 0.9]

/** Two identical halves: sliding exactly one of them loops without a seam. */
const crest = (height: number, lift: number) => {
  const width = 1440 / profile.length
  const y = (index: number) => height - lift * (profile[index % profile.length] ?? 0)
  const line = Array.from({ length: profile.length * 2 }, (_, index) => {
    const x = index * width
    return `C${x + width * 0.4} ${y(index)} ${x + width * 0.6} ${y(index + 1)} ${x + width} ${y(index + 1)}`
  })
  return `M0 ${y(0)}${line.join('')}V200H0Z`
}

type WaveProps = {
  height: number
  lift: number
  fill: string
  period: number
  reverse?: boolean
  className?: string
}

export const Wave = ({ height, lift, fill, period, reverse = false, className = '' }: WaveProps) => (
  <svg
    viewBox="0 0 2880 200"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`swell absolute bottom-0 left-0 h-full w-[200%] min-w-[180rem] ${className}`}
    style={{ '--period': `${period}s`, animationDirection: reverse ? 'reverse' : undefined } as CSSProperties}
  >
    <path d={crest(height, lift)} fill={fill} />
  </svg>
)
