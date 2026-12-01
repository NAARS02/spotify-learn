import type { ReactNode } from 'react'

type IconProps = { className?: string }

/** Plain geometric icons drawn in code. Nothing here reproduces a brand logo. */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

function Svg({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? 'size-6'} aria-hidden="true">
      {children}
    </svg>
  )
}

export function HomeIcon({ className, active }: IconProps & { active?: boolean }) {
  return (
    <Svg className={className}>
      {active ? (
        <path d="M12 2.6 2.5 10.5V21h6.3v-6.1h6.4V21h6.3V10.5z" fill="currentColor" />
      ) : (
        <path d="M12 3.5 3.4 10.8V20.2h5.6v-6h6v6h5.6V10.8z" {...stroke} />
      )}
    </Svg>
  )
}

export function SearchIcon({ className, active }: IconProps & { active?: boolean }) {
  return (
    <Svg className={className}>
      <circle cx="10.5" cy="10.5" r="6.8" {...stroke} strokeWidth={active ? 2.4 : 1.8} />
      <path d="M15.6 15.6 21 21" {...stroke} strokeWidth={active ? 2.4 : 1.8} />
    </Svg>
  )
}

export function LibraryIcon({ className, active }: IconProps & { active?: boolean }) {
  const w = active ? 3.4 : 2.2
  return (
    <Svg className={className}>
      <path d="M4 3.5v17M10 3.5v17" {...stroke} strokeWidth={w} />
      <path d="M15.6 4.3 19.8 20" {...stroke} strokeWidth={w} />
    </Svg>
  )
}

/** Learn tab: a small keyboard, so it never reads as the library shelf. */
export function LearnIcon({ className, active }: IconProps & { active?: boolean }) {
  return (
    <Svg className={className}>
      <rect x="2.6" y="6.5" width="18.8" height="11" rx="1.8" {...stroke} strokeWidth={active ? 2.2 : 1.8} />
      <path d="M8.3 6.5v11M13.7 6.5v11" {...stroke} strokeWidth={active ? 2.2 : 1.8} />
      {active && (
        <>
          <rect x="6.3" y="6.5" width="2.6" height="6" fill="currentColor" />
          <rect x="11.7" y="6.5" width="2.6" height="6" fill="currentColor" />
          <rect x="17.1" y="6.5" width="2.6" height="6" fill="currentColor" />
        </>
      )}
    </Svg>
  )
}

export function PlayIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 4.3 20 12 7 19.7z" fill="currentColor" />
    </Svg>
  )
}

export function PauseIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M6.5 4h3.6v16H6.5zM13.9 4h3.6v16h-3.6z" fill="currentColor" />
    </Svg>
  )
}

export function SkipBackIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M18.5 5v14L8.3 12zM5.5 5h2.3v14H5.5z" fill="currentColor" />
    </Svg>
  )
}

export function SkipForwardIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5.5 5v14L15.7 12zM16.2 5h2.3v14h-2.3z" fill="currentColor" />
    </Svg>
  )
}

export function ShuffleIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M3.5 7h3.2l3 4m4 5.9h3.4M3.5 17h3.2l9.4-10h2.4" {...stroke} />
      <path d="M17.6 4.4 20.5 7l-2.9 2.6M17.6 14.3l2.9 2.6-2.9 2.6" {...stroke} />
    </Svg>
  )
}

export function RepeatIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M7 5h10a3.5 3.5 0 0 1 3.5 3.5V11M17 19H7a3.5 3.5 0 0 1-3.5-3.5V13" {...stroke} />
      <path d="M18.2 13.2 20.5 11l-2.3-2.2M5.8 10.8 3.5 13l2.3 2.2" {...stroke} />
    </Svg>
  )
}

export function HeartIcon({ className, filled }: IconProps & { filled?: boolean }) {
  const d =
    'M12 20.3S3.6 15.2 3.6 9.5A4.6 4.6 0 0 1 12 6.9a4.6 4.6 0 0 1 8.4 2.6c0 5.7-8.4 10.8-8.4 10.8z'
  return (
    <Svg className={className}>
      {filled ? <path d={d} fill="currentColor" /> : <path d={d} {...stroke} />}
    </Svg>
  )
}

export function ChevronLeftIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M15 4.5 7.5 12 15 19.5" {...stroke} strokeWidth={2.1} />
    </Svg>
  )
}

export function ChevronRightIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M9 4.5 16.5 12 9 19.5" {...stroke} strokeWidth={2.1} />
    </Svg>
  )
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4.5 8.5 12 16l7.5-7.5" {...stroke} strokeWidth={2.1} />
    </Svg>
  )
}

export function MoreIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="5" r="1.7" fill="currentColor" />
      <circle cx="12" cy="12" r="1.7" fill="currentColor" />
      <circle cx="12" cy="19" r="1.7" fill="currentColor" />
    </Svg>
  )
}

export function GearIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="3.2" {...stroke} />
      <path
        d="M12 2.8v2.4M12 18.8v2.4M4.5 12H2.1M21.9 12h-2.4M6.4 6.4 4.7 4.7M19.3 19.3l-1.7-1.7M17.6 6.4l1.7-1.7M4.7 19.3l1.7-1.7"
        {...stroke}
      />
    </Svg>
  )
}

export function LockIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="4.8" y="10.2" width="14.4" height="10" rx="2" {...stroke} />
      <path d="M8.4 10.2V7.6a3.6 3.6 0 0 1 7.2 0v2.6" {...stroke} />
    </Svg>
  )
}

export function CheckIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M4.5 12.8 9.3 17.5 19.5 7" {...stroke} strokeWidth={2.2} />
    </Svg>
  )
}

export function PlusIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 4.5v15M4.5 12h15" {...stroke} strokeWidth={2.1} />
    </Svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" {...stroke} strokeWidth={2.1} />
    </Svg>
  )
}

export function StarIcon({ className, filled }: IconProps & { filled?: boolean }) {
  const d = 'M12 3.6 14.6 9l5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.8 9.4 9z'
  return (
    <Svg className={className}>
      {filled ? <path d={d} fill="currentColor" /> : <path d={d} {...stroke} />}
    </Svg>
  )
}

export function UsersIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="9" cy="8.4" r="3.4" {...stroke} />
      <path d="M2.8 20c0-3.4 2.8-5.6 6.2-5.6s6.2 2.2 6.2 5.6" {...stroke} />
      <path d="M16.2 5.6a3.1 3.1 0 0 1 0 6M18 14.9c2 .7 3.3 2.4 3.3 5.1" {...stroke} />
    </Svg>
  )
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" {...stroke} />
      <path d="M3.5 10h17M8.5 3.5v4M15.5 3.5v4" {...stroke} />
    </Svg>
  )
}

export function VideoIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="2.8" y="6.2" width="12.6" height="11.6" rx="2" {...stroke} />
      <path d="M15.4 11l5.8-3.2v8.4L15.4 13z" {...stroke} />
    </Svg>
  )
}

export function MicIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <rect x="9.2" y="2.8" width="5.6" height="10.4" rx="2.8" {...stroke} />
      <path d="M5.6 11.6a6.4 6.4 0 0 0 12.8 0M12 18v3.2" {...stroke} />
    </Svg>
  )
}

export function BoltIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M13.2 2.5 5.5 13.6h5.1l-.9 7.9 7.8-11.3h-5.2z" fill="currentColor" />
    </Svg>
  )
}

export function ClockIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="8.6" {...stroke} />
      <path d="M12 7.2V12l3.4 2.1" {...stroke} />
    </Svg>
  )
}

export function SpeakerIcon({ className, muted }: IconProps & { muted?: boolean }) {
  return (
    <Svg className={className}>
      <path d="M4 9.5h3.2L12 5.4v13.2L7.2 14.5H4z" {...stroke} />
      {muted ? (
        <path d="M15.6 9.8l4.4 4.4M20 9.8l-4.4 4.4" {...stroke} />
      ) : (
        <path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.6a7.6 7.6 0 0 1 0 10.8" {...stroke} />
      )}
    </Svg>
  )
}

export function LoopIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path
        d="M7.6 6.6h8.8a4 4 0 0 1 4 4v2.8a4 4 0 0 1-4 4H7.6a4 4 0 0 1-4-4v-2.8a4 4 0 0 1 4-4"
        {...stroke}
      />
      <path d="M9.8 4.4 7.3 6.6l2.5 2.2" {...stroke} />
    </Svg>
  )
}

export function PinIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 21.2s6.4-6 6.4-10.4A6.4 6.4 0 0 0 5.6 10.8C5.6 15.2 12 21.2 12 21.2z" {...stroke} />
      <circle cx="12" cy="10.6" r="2.3" {...stroke} />
    </Svg>
  )
}
