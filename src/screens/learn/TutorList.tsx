import { useMemo, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { Stars } from '../../components/learn/Stars'
import { TopBar } from '../../components/shell/TopBar'
import { Avatar } from '../../components/ui/Avatar'
import { Badge, Chip, Meta } from '../../components/ui/primitives'
import { money } from '../../data/pricing'
import { getSong } from '../../data/songs'
import { tutorsForSong, weeksAgoFor, type TeachesLevel } from '../../data/tutors'
import { useT, type DictKey } from '../../i18n'
import type { Instrument } from '../../types'

export function TutorList() {
  const { songId } = useParams()
  const navigate = useNavigate()
  const t = useT()
  const song = getSong(songId)

  const [tonight, setTonight] = useState(false)
  const [instrument, setInstrument] = useState<Instrument | null>(null)
  const [level, setLevel] = useState<TeachesLevel | null>(null)
  const [language, setLanguage] = useState<string | null>(null)

  const pool = useMemo(() => tutorsForSong(songId), [songId])

  const instruments = useMemo(
    () => [...new Set(pool.flatMap((x) => x.instruments))],
    [pool]
  )
  const levels = useMemo(() => [...new Set(pool.map((x) => x.teaches))], [pool])
  const languages = useMemo(() => [...new Set(pool.flatMap((x) => x.languages))], [pool])

  const results = pool.filter(
    (x) =>
      (!tonight || x.availableTonight) &&
      (!instrument || x.instruments.includes(instrument)) &&
      (!level || x.teaches === level) &&
      (!language || x.languages.includes(language))
  )

  if (!song) return <Navigate to="/learn" replace />

  const anyFilter = tonight || instrument || level || language

  return (
    <div className="pb-8">
      <TopBar title={t('tutors.title')} />
      <p className="px-4 pb-3 text-[13px] text-muted">{song.title}</p>

      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-1">
        <Chip active={tonight} onClick={() => setTonight(!tonight)}>
          {t('tutors.tonight')}
        </Chip>
        {instruments.map((i) => (
          <Chip
            key={i}
            active={instrument === i}
            onClick={() => setInstrument(instrument === i ? null : i)}
          >
            {t(`instrument.${i}`)}
          </Chip>
        ))}
        {levels.map((l) => (
          <Chip key={l} active={level === l} onClick={() => setLevel(level === l ? null : l)}>
            {t(`tutors.level.${l}` as DictKey)}
          </Chip>
        ))}
        {languages.map((l) => (
          <Chip
            key={l}
            active={language === l}
            onClick={() => setLanguage(language === l ? null : l)}
          >
            {l}
          </Chip>
        ))}
      </div>

      <div className="flex items-center justify-between px-4 pb-1 pt-4">
        <Meta>{t('tutors.count', { n: results.length })}</Meta>
        {anyFilter && (
          <button
            onClick={() => {
              setTonight(false)
              setInstrument(null)
              setLevel(null)
              setLanguage(null)
            }}
            className="text-[12px] font-semibold text-green"
          >
            {t('tutors.clear')}
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 px-4 pt-2">
        {results.map((tutor) => (
          <button
            key={tutor.id}
            onClick={() => navigate(`/learn/tutor/${tutor.id}?song=${songId}`)}
            className="rounded-lg bg-surface p-4 text-left transition hover:bg-surface2"
          >
            <div className="flex items-start gap-3">
              <Avatar name={tutor.firstName} size={48} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[16px] font-bold">{tutor.firstName}</span>
                  <span className="shrink-0 text-[13px] font-semibold">
                    {t('tutors.perSession', { price: money(tutor.priceEur) })}
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] text-muted">
                  {t('tutors.learnedAgo', { n: weeksAgoFor(tutor, songId) })}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Stars value={tutor.rating} />
                  <span className="text-[12px] text-muted">
                    {tutor.rating.toFixed(1)} · {t('tutors.sessions', { n: tutor.sessions })}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-muted">{tutor.languages.join(', ')}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge tone="green">{t('tutors.certified')}</Badge>
                  <Badge>{t(`tutors.level.${tutor.teaches}` as DictKey)}</Badge>
                  {tutor.availableTonight && <Badge>{t('tutors.tonight')}</Badge>}
                </div>
              </div>
            </div>
          </button>
        ))}

        {results.length === 0 && <p className="py-6 text-[14px] text-muted">{t('tutors.none')}</p>}
      </div>
    </div>
  )
}
