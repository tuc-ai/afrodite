'use client'

import dynamic from 'next/dynamic'

// React Native writes its styles in the browser, so it is only drawn there.
const Screen = dynamic(() => import('./native-screen'), { ssr: false })

export const Phone = () => (
  <div className="mx-auto w-full max-w-[22.5rem] rounded-[2.75rem] border-[10px] border-surface-canvas bg-surface shadow-floating">
    <div className="h-[32rem] overflow-hidden rounded-[2.1rem] pt-8">
      <Screen />
    </div>
  </div>
)
