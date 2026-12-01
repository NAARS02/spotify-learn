import { useNavigate } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { Avatar } from '../../components/ui/Avatar'
import { ChevronRightIcon, LockIcon } from '../../components/ui/icons'
import { Button, Card } from '../../components/ui/primitives'
import { groups } from '../../data/groups'
import { getSong } from '../../data/songs'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'

export function GroupsList() {
  const t = useT()
  const navigate = useNavigate()
  const ownGroups = useApp((s) => s.ownGroups)
  const persona = useApp((s) => s.persona)

  const mine = groups
    .filter((g) => g.persona === persona)
    .map((g) => ({ id: g.id, name: g.name, songId: g.songId, members: g.members }))

  const all = [...mine, ...ownGroups]

  return (
    <div className="flex min-h-full flex-col pb-4">
      <TopBar title={t('groups.title')} onBack={() => navigate('/learn')} />

      <div className="flex flex-col gap-3 px-4">
        {all.map((group) => {
          const song = getSong(group.songId)
          return (
            <button
              key={group.id}
              onClick={() => navigate(`/learn/groups/${group.id}`)}
              className="rounded-lg bg-surface p-4 text-left transition hover:bg-surface2"
            >
              <div className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-bold">{group.name}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-muted">
                    <LockIcon className="size-3.5" />
                    {t('groups.private')} · {t('groups.members', { n: group.members.length })}
                  </p>
                  {song && <p className="mt-0.5 truncate text-[12px] text-muted">{song.title}</p>}
                </div>
                <ChevronRightIcon className="size-4 shrink-0 text-muted" />
              </div>
              <div className="mt-3 flex -space-x-2">
                {group.members.map((m) => (
                  <span key={m} className="ring-2 ring-surface">
                    <Avatar name={m === 'You' ? t('groups.you') : m} size={28} />
                  </span>
                ))}
              </div>
            </button>
          )
        })}
      </div>

      <div className="mt-6 px-4">
        <Card onClick={() => navigate('/learn/events')}>
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold">{t('groups.eventsCard')}</p>
              <p className="mt-0.5 text-[12px] text-muted">{t('groups.eventsCardNote')}</p>
            </div>
            <ChevronRightIcon className="size-4 shrink-0 text-muted" />
          </div>
        </Card>
      </div>

      <div className="mt-auto px-4 pb-7 pt-8">
        <Button full onClick={() => navigate('/learn/groups/new')}>
          {t('groups.create')}
        </Button>
      </div>
    </div>
  )
}
