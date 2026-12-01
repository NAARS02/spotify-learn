import type { ReactNode } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { Stars } from '../../components/learn/Stars'
import { TopBar } from '../../components/shell/TopBar'
import { Avatar } from '../../components/ui/Avatar'
import { PlayIcon } from '../../components/ui/icons'
import { Badge, Button, Chip } from '../../components/ui/primitives'
import { CLIP_SECONDS, SESSION_MINUTES, money } from '../../data/pricing'
import { getSong } from '../../data/songs'
import { getTutor } from '../../data/tutors'
import { useT, type DictKey } from '../../i18n'

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-7 px-4">
      <h2 className="mb-2.5 text-[15px] font-bold">{title}</h2>
      {children}
    </section>
  )
}

export function TutorProfile() {
  const { tutorId } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const t = useT()
  const tutor = getTutor(tutorId)
  const songId = params.get('song')

  if (!tutor) return <Navigate to="/learn" replace />

  function path(kind: 'book' | 'clip', slotId?: string) {
    const p = new URLSearchParams()
    if (songId) p.set('song', songId)
    if (slotId) p.set('slot', slotId)
    const query = p.toString()
    return `/learn/tutor/${tutor!.id}/${kind}${query ? `?${query}` : ''}`
  }

  return (
    <div className="pb-8">
      <TopBar title={t('tutor.meet')} />

      <div className="flex items-start gap-3 px-4">
        <Avatar name={tutor.firstName} size={64} />
        <div className="min-w-0 flex-1">
          <h1 className="text-[22px] font-bold tracking-[-0.02em]">{tutor.firstName}</h1>
          <div className="mt-1 flex items-center gap-2">
            <Stars value={tutor.rating} />
            <span className="text-[12px] text-muted">
              {tutor.rating.toFixed(1)} · {t('tutors.sessions', { n: tutor.sessions })}
            </span>
          </div>
          <p className="mt-1 text-[12px] text-muted">
            {t('tutor.speaks', { languages: tutor.languages.join(', ') })}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge tone="green">{t('tutors.certified')}</Badge>
            <Badge>{t(`tutors.level.${tutor.teaches}` as DictKey)}</Badge>
          </div>
        </div>
      </div>

      <Group title={t('tutor.intro')}>
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#2a2a2a] to-[#121212]">
          <Avatar name={tutor.firstName} size={56} />
          <span className="absolute bottom-3 right-3 flex size-11 items-center justify-center rounded-full bg-white text-black">
            <PlayIcon className="size-5 translate-x-0.5" />
          </span>
        </div>
        <p className="mt-2 text-[12px] text-muted">{t('tutor.introNote')}</p>
      </Group>

      <Group title={t('tutor.about')}>
        <p className="text-[14px] leading-relaxed text-white/90">{tutor.about}</p>
      </Group>

      <Group title={t('tutor.teaches')}>
        <div className="flex flex-col gap-2">
          {tutor.songs.map((s) => {
            const song = getSong(s.songId)
            if (!song) return null
            return (
              <div key={s.songId} className="rounded-lg bg-surface px-4 py-3">
                <p className="text-[14px] font-semibold">{song.title}</p>
                <p className="mt-0.5 text-[12px] text-muted">
                  {t('tutors.learnedAgo', { n: s.learnedWeeksAgo })}
                </p>
              </div>
            )
          })}
        </div>
      </Group>

      <Group title={t('tutor.reviews')}>
        <div className="flex flex-col gap-2">
          {tutor.reviews.map((r) => (
            <div key={r.id} className="rounded-lg bg-surface p-4">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-semibold">{r.by}</span>
                <Stars value={r.stars} />
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/90">{r.text}</p>
            </div>
          ))}
        </div>
      </Group>

      <Group title={t('tutor.slots')}>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
          {tutor.slots.map((slot) => (
            <Chip key={slot.id} onClick={() => navigate(path('book', slot.id))}>
              {slot.label}
            </Chip>
          ))}
        </div>
      </Group>

      <div className="mt-8 flex flex-col gap-3 px-4">
        <Button full onClick={() => navigate(path('book'))}>
          {t('tutor.book', { n: SESSION_MINUTES })} · {money(tutor.priceEur)}
        </Button>
        <Button full variant="secondary" onClick={() => navigate(path('clip'))}>
          {t('tutor.sendClip', { n: CLIP_SECONDS })}
        </Button>
        <button
          onClick={() => navigate('/learn/pricing')}
          className="h-10 text-[13px] font-semibold text-muted underline"
        >
          {t('book.seePricing')}
        </button>
      </div>
    </div>
  )
}
