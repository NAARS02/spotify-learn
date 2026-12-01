import { createContext, useContext } from 'react'

/** Sheets, toasts and overlays portal into the phone frame, not the document body. */
export const FrameContext = createContext<HTMLElement | null>(null)

export function useFrameEl() {
  return useContext(FrameContext)
}
