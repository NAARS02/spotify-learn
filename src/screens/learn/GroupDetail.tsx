import { Navigate, useNavigate, useParams } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { Avatar } from '../../components/ui/Avatar'
import { LockIcon, PlayIcon } from '../../components/ui/icons'
import { Button, Meta, cx } from '../../components/ui/primitives'
import { getGroup } from '../../data/groups'
import { getSong } from '../../data/songs'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'
import { useToast } from '../../store/useToast'

function ClapButton({
  count,
  active,
  onClick,
  label,
}: {
  count: number
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition',
        active ? 'bg-green text-black' : 'bg-surface2 text-white'
      )}
    >
      {label} · {count}
    </button>
  )
}

export function GroupDetail() {
  const { groupId } = useParams()
  const navigate = useNavigate()
  const t = useT()
  const dataGroup = getGroup(groupId)
  const ownGroup = useApp((s) => s.ownGroups.find((g) => g.id === groupId))
  const ownPosts = useApp((s) => s.ownPosts.filter((p) => p.groupId === groupId))
  const clapped = useApp((s) => s.clapped)
  const toggleClap = useApp((s) => s.toggleClap)
  const shareClip = useApp((s) => s.shareClip)
  const myPoints = useApp((s) => s.points.total)
  const pushToast = useToast((s) => s.push)

  if (!dataGroup && !ownGroup) return <Navigate to="/learn/groups" replace />

  const name = dataGroup?.name ?? ownGroup!.name
  const songId = dataGroup?.songId ?? ownGroup!.songId
  const members = dataGroup?.members ?? ownGroup!.members
  const song = getSong(songId)

  const posts = [
    ...ownPosts.map((p) => ({
      id: p.id,
      author: 'You',
      kind: p.kind,
      text: p.text,
      clipSeconds: p.clipSeconds,
      claps: 0,
    })),
    ...(dataGroup?.posts ?? []),
  ]

  // "You" always shows the real score, so the board matches the points screen.
  const scoreboard = [...(dataGroup?.scoreboard ?? [{ name: 'You', points: 0 }])]
    .map((row) => (row.name === 'You' ? { ...row, points: myPoints } : row))
    .sort((a, b) => b.points - a.points)

  return (
    <div className="pb-8">
      <TopBar title={name} onBack={() => navigate('/learn/groups')} />

      <div className="px-4">
        <p className="flex items-center gap-1.5 text-[12px] text-muted">
          <LockIcon className="size-3.5" />
          {t('groups.private')} · {t('groups.members', { n: members.length })}
          {song ? ` · ${song.title}` : ''}
        </p>
        <div className="mt-3 flex -space-x-2">
          {members.map((m) => (
            <span key={m} className="ring-2 ring-base">
              <Avatar name={m === 'You' ? t('groups.you') : m} size={32} />
            </span>
          ))}
        </div>
      </div>

      {/* the feed */}
      <section className="mt-7 px-4">
        <h2 className="mb-2.5 text-[15px] font-bold">{t('groups.feed')}</h2>
        <div className="flex flex-col gap-3">
          {posts.length === 0 && <Meta>{t('groups.empty')}</Meta>}
          {posts.map((post) => {
            const key = `${groupId}:${post.id}`
            const mine = clapped.includes(key)
            return (
              <div key={post.id} className="rounded-lg bg-surface p-4">
                <div className="flex items-center gap-2">
                  <Avatar
                    name={post.author === 'You' ? t('groups.you') : post.author}
                    size={28}
                  />
                  <span className="text-[13px] font-semibold">
                    {post.author === 'You' ? t('groups.you') : post.author}
                  </span>
                </div>

                {post.kind === 'clip' && (
                  <div className="mt-3 flex items-center gap-3 rounded-md bg-surface2 p-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-black">
                      <PlayIcon className="size-4 translate-x-0.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block h-1 rounded-full bg-white/25">
                        <span className="block h-full w-1/3 rounded-full bg-white/70" />
                      </span>
                      <span className="mt-1.5 block text-[11px] text-muted">
                        {t('groups.clip', { n: post.clipSeconds ?? 30 })}
                      </span>
                    </span>
                  </div>
                )}

                <p className="mt-3 text-[14px] leading-relaxed text-white/90">{post.text}</p>

                <div className="mt-3">
                  <ClapButton
                    count={post.claps + (mine ? 1 : 0)}
                    active={mine}
                    onClick={() => toggleClap(key)}
                    label={t('groups.clap')}
                  />
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-4">
          <Button
            full
            variant="secondary"
            onClick={() => {
              if (!groupId) return
              shareClip(groupId, t('groups.shareText'))
              pushToast(t('groups.shared'))
            }}
          >
            {t('groups.share')}
          </Button>
        </div>
      </section>

      {/* the friends-only scoreboard for this song */}
      <section className="mt-7 px-4">
        <h2 className="text-[15px] font-bold">{t('groups.scoreboard')}</h2>
        <Meta className="mt-1">{t('groups.scoreboardNote')}</Meta>
        <div className="mt-3 overflow-hidden rounded-lg bg-surface">
          {scoreboard.map((row, i) => (
            <div
              key={row.name}
              className="flex items-center gap-3 border-b border-white/5 px-4 py-3 last:border-0"
            >
              <span className="w-4 shrink-0 text-[13px] font-bold text-muted">{i + 1}</span>
              <Avatar name={row.name === 'You' ? t('groups.you') : row.name} size={28} />
              <span
                className={cx(
                  'min-w-0 flex-1 truncate text-[14px]',
                  row.name === 'You' ? 'font-bold' : 'font-medium'
                )}
              >
                {row.name === 'You' ? t('groups.you') : row.name}
              </span>
              <span className="shrink-0 text-[13px] font-semibold tabular-nums">{row.points}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
