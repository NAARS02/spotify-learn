import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useApp } from '../../store/useApp'
import { CAPTION_H, CaptionBar } from '../demo/CaptionBar'
import { Toasts } from '../ui/Toasts'
import { BottomNav } from './BottomNav'
import { MiniPlayer } from './MiniPlayer'
import { MINI_H, NAV_H } from './PhoneFrame'

/** Tabbed screens: bottom nav, plus the mini player whenever a song is loaded. */
export function ShellLayout() {
  const { pathname } = useLocation()
  const scroller = useRef<HTMLDivElement>(null)
  const hasSong = useApp((s) => s.player.songId !== null)
  const captionsOn = useApp((s) => s.captionsOn)

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [pathname])

  const pad = NAV_H + (hasSong ? MINI_H + 12 : 0) + 16

  return (
    <>
      <CaptionBar />
      <div
        ref={scroller}
        className="app-scroll absolute inset-0 overflow-x-hidden overflow-y-auto"
        style={{ paddingBottom: pad, paddingTop: captionsOn ? CAPTION_H : 0 }}
      >
        <Outlet />
      </div>
      <MiniPlayer />
      <BottomNav />
      <Toasts bottomOffset={pad} />
    </>
  )
}
