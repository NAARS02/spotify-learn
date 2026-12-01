import { NavLink } from 'react-router'
import { HomeIcon, LearnIcon, LibraryIcon, SearchIcon } from '../ui/icons'
import { useT } from '../../i18n'
import { cx } from '../ui/primitives'
import { NAV_H } from './PhoneFrame'

const tabs = [
  { to: '/home', key: 'nav.home', Icon: HomeIcon },
  { to: '/search', key: 'nav.search', Icon: SearchIcon },
  { to: '/library', key: 'nav.library', Icon: LibraryIcon },
  { to: '/learn', key: 'nav.learn', Icon: LearnIcon },
] as const

export function BottomNav() {
  const t = useT()
  return (
    <nav
      className="absolute inset-x-0 bottom-0 z-30 flex items-stretch border-t border-white/5 bg-[#0b0b0b]"
      style={{ height: NAV_H }}
    >
      {tabs.map(({ to, key, Icon }) => (
        <NavLink key={to} to={to} className="flex flex-1 flex-col items-center justify-center gap-1">
          {({ isActive }) => (
            <>
              <Icon className={cx('size-6', isActive ? 'text-white' : 'text-muted')} active={isActive} />
              <span
                className={cx(
                  'text-[10px] leading-none',
                  isActive ? 'font-semibold text-white' : 'text-muted'
                )}
              >
                {t(key)}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
