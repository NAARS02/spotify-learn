import { useNavigate } from 'react-router'
import { LearnSongCard, Shelf } from '../../components/media/Cards'
import { Card, ProgressBar, cx } from '../../components/ui/primitives'
import { ChevronRightIcon } from '../../components/ui/icons'
import { getSong, learnSongs } from '../../data/songs'
import { rankFor } from '../../data/points'
import { useT } from '../../i18n'
import { firstSongFor } from '../../lib/onboarding'
import { useApp } from '../../store/useApp'

function DayDots({ day }: { day: number }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: 7 }, (_, i) => (
        <span
          key={i}
          className={cx('size-2.5 rounded-full', i < day ? 'bg-green' : 'bg-white/20')}
        />
      ))}
    </div>
  )
}

export function LearnHub() {
  const t = useT()
  const navigate = useNavigate()
  const learn = useApp((s) => s.learn)
  const points = useApp((s) => s.points)
  const instrument = useApp((s) => s.onboarding.instrument)
  const setCurrentSong = useApp((s) => s.setCurrentSong)

  const songId = learn.currentSongId ?? firstSongFor(instrument, null)
  const song = getSong(songId)
  const progress = learn.progress[songId] ?? { sectionsDone: [], completed: false }
  const sections = song?.learn?.sections ?? []
  const nextSection = sections.find((s) => !progress.sectionsDone.includes(s.id)) ?? sections[0]
  const fraction = sections.length ? progress.sectionsDone.length / sections.length : 0
  const rank = rankFor(points.total)

  function openSong(id: string) {
    setCurrentSong(id)
    navigate(`/learn/play/${id}`)
  }

  return (
    <div className="pt-4">
      <h1 className="px-4 text-[26px] font-bold tracking-[-0.02em]">{t('hub.title')}</h1>

      {/* 1. the week */}
      <div className="mt-4 px-4">
        <div className="rounded-lg bg-surface p-4">
          <p className="text-[13px] font-semibold">{t('hub.week')}</p>
          <p className="mt-0.5 text-[12px] text-muted">{t('hub.day', { n: learn.dayIndex })}</p>
          <div className="mt-3">
            <DayDots day={learn.dayIndex} />
          </div>
        </div>
      </div>

      {/* 2. continue */}
      {song && (
        <div className="mt-3 px-4">
          <Card onClick={() => openSong(songId)}>
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-bold">{song.title}</p>
                <p className="mt-0.5 truncate text-[12px] text-muted">
                  {progress.completed
                    ? t('hub.sectionsDone', { done: sections.length, total: sections.length })
                    : t('hub.nextSection', { section: nextSection?.name ?? '' })}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-green px-4 py-2 text-[13px] font-bold text-black">
                {t('hub.continue')}
              </span>
            </div>
            <ProgressBar value={fraction} className="mt-3" />
            <p className="mt-2 text-[11px] text-muted">
              {t('hub.sectionsDone', { done: progress.sectionsDone.length, total: sections.length })}
            </p>
          </Card>
        </div>
      )}

      {/* 3. points and level */}
      <div className="mt-3 px-4">
        <Card onClick={() => navigate('/learn/points')}>
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold">{t('hub.points', { n: points.total })}</p>
              <p className="mt-0.5 text-[12px] text-muted">
                {t('hub.level', { rank: t(rank.labelKey) })}
              </p>
            </div>
            <span className="shrink-0 text-[12px] font-semibold text-muted">
              {t('hub.pointsHow')}
            </span>
            <ChevronRightIcon className="size-4 shrink-0 text-muted" />
          </div>
        </Card>
      </div>

      {/* shown once a song is finished */}
      {progress.completed && song && (
        <div className="mt-3 px-4">
          <Card onClick={() => navigate(`/learn/teach/${songId}`)}>
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-bold">{t('hub.teach')}</p>
                <p className="mt-0.5 text-[12px] leading-relaxed text-muted">
                  {t('hub.teachNote', { song: song.title })}
                </p>
              </div>
              <ChevronRightIcon className="size-4 shrink-0 text-muted" />
            </div>
          </Card>
        </div>
      )}

      {/* 4. the shelf */}
      <Shelf title={t('home.shelf.learnMostPlayed')}>
        {learnSongs.map((s) => (
          <LearnSongCard key={s.id} song={s} onClick={() => openSong(s.id)} />
        ))}
      </Shelf>

      {/* 5. the two doors */}
      <div className="mt-7 flex flex-col gap-3 px-4">
        <Card onClick={() => navigate(`/learn/tutors/${songId}`)}>
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold">{t('hub.tutors')}</p>
              <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{t('hub.tutorsNote')}</p>
            </div>
            <ChevronRightIcon className="size-4 shrink-0 text-muted" />
          </div>
        </Card>
        <Card onClick={() => navigate('/learn/groups')}>
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold">{t('hub.community')}</p>
              <p className="mt-0.5 text-[12px] leading-relaxed text-muted">
                {t('hub.communityNote')}
              </p>
            </div>
            <ChevronRightIcon className="size-4 shrink-0 text-muted" />
          </div>
        </Card>
      </div>

      <div className="h-4" />
    </div>
  )
}
