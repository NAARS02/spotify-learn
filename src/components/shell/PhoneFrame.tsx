import { useState, type ReactNode } from 'react'
import { FrameContext } from './FrameContext'

export const NAV_H = 62
export const MINI_H = 58

/**
 * On a phone the app fills the screen. On a desktop it sits centred in a
 * 390 x 844 frame, which is the size the whole prototype is designed for.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const [el, setEl] = useState<HTMLElement | null>(null)

  return (
    <div className="flex min-h-dvh items-center justify-center bg-black md:p-6">
      <div
        ref={setEl}
        className="relative h-dvh w-full overflow-hidden bg-base md:h-[844px] md:max-h-[calc(100dvh-3rem)] md:w-[390px] md:rounded-[40px] md:ring-1 md:ring-white/10"
      >
        <FrameContext.Provider value={el}>{children}</FrameContext.Provider>
      </div>
    </div>
  )
}
