import { useEffect, useMemo, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { Button, Chip, ProgressBar, cx } from '../../components/ui/primitives'
import {
  ChevronLeftIcon,
  LoopIcon,
  PauseIcon,
  PlayIcon,
  SpeakerIcon,
} from '../../components/ui/icons'
import { POINTS } from '../../data/points'
import { getSong } from '../../data/songs'
import { useChordTones } from '../../hooks/useChordTones'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'
import { useToast } from '../../store/useToast'

const SPEEDS = [0.5, 0.75, 1] as const
const TICK_MS = 100

/**
 * The core learning screen: the chord you play now, the chords coming next, and
 * the lyric line in time with a simulated track. Nothing else lives here.
 */
export function PlayAlong() {
  const { songId } = useParams()
  const navigate = useNavigate()
  const t = useT()
  const song = getSong(songId)

  const setCurrentSong = useApp((s) => s.setCurrentSong)
  const setPlaying = useApp((s) => s.setPlaying)
  const completeSection = useApp((s) => s.completeSection)
  const completeSong = useApp((s) => s.completeSong)
  const addPracticeSeconds = useApp((s) => s.addPracticeSeconds)
  const pushToast = useToast((s) => s.push)

  const [sectionIndex, setSectionIndex] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [playing, setPlayingLocal] = useState(false)
  const [speed, setSpeed] = useState<number>(0.75)
  const [loop, setLoop] = useState(false)
  const [sound, setSound] = useState(true)
  const [finished, setFinished] = useState(false)
  const practiceBuffer = useRef(0)

  const playChord = useChordTones(sound)

  const learn = song?.learn
  const sections = learn?.sections ?? []
  const section = sections[sectionIndex]
  const steps = section?.steps ?? []
  const step = steps[stepIndex]

  const beatSeconds = learn ? 60 / learn.bpm : 0.5
  const stepSeconds = (step?.beats ?? 4) * beatSeconds

  const totalSteps = useMemo(
    () => sections.reduce((sum, s) => sum + s.steps.length, 0),
    [sections]
  )
  const stepsBefore = useMemo(
    () => sections.slice(0, sectionIndex).reduce((sum, s) => sum + s.steps.length, 0),
    [sections, sectionIndex]
  )

  // Entering the screen stops the music player: one thing plays at a time.
  useEffect(() => {
    if (!songId) return
    setCurrentSong(songId)
    setPlaying(false)
  }, [songId, setCurrentSong, setPlaying])

  useEffect(() => {
    if (!playing || !section) return
    const id = window.setInterval(() => {
      setElapsed((prev) => prev + (TICK_MS / 1000) * speed)
      practiceBuffer.current += TICK_MS / 1000
      if (practiceBuffer.current >= 5) {
        addPracticeSeconds(practiceBuffer.current)
        practiceBuffer.current = 0
      }
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [playing, section, speed, addPracticeSeconds])

  // Step and section advance. Kept in an effect so the timer stays dumb.
  useEffect(() => {
    if (!playing || !section || elapsed < stepSeconds) return
    setElapsed(0)

    if (stepIndex + 1 < steps.length) {
      setStepIndex(stepIndex + 1)
      playChord(steps[stepIndex + 1].chord)
      return
    }

    const earned = completeSection(song!.id, section.id)
    if (earned > 0) pushToast(t('play.sectionDone', { n: earned, section: section.name }))

    if (loop) {
      setStepIndex(0)
      playChord(steps[0].chord)
      return
    }

    if (sectionIndex + 1 < sections.length) {
      setSectionIndex(sectionIndex + 1)
      setStepIndex(0)
      playChord(sections[sectionIndex + 1].steps[0].chord)
      return
    }

    const songPoints = completeSong(song!.id)
    if (songPoints > 0) pushToast(t('play.songDone', { n: songPoints }))
    setPlayingLocal(false)
    setFinished(true)
  }, [
    playing,
    elapsed,
    stepSeconds,
    stepIndex,
    steps,
    section,
    sectionIndex,
    sections,
    loop,
    song,
    completeSection,
    completeSong,
    pushToast,
    playChord,
    t,
  ])

  if (!song || !learn) return <Navigate to="/learn" replace />

  function toggle() {
    if (!playing) playChord(step?.chord ?? learn!.chords[0])
    setPlayingLocal(!playing)
  }

  if (finished) {
    return (
      <div className="flex min-h-full flex-col px-6 pb-8 pt-16">
        <h1 className="text-[28px] font-bold leading-tight tracking-[-0.02em]">
          {t('play.finishedTitle', { song: song.title })}
        </h1>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">{t('play.finishedBody')}</p>

        <div className="mt-8 flex flex-col gap-2">
          {sections.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-lg bg-surface px-4 py-3"
            >
              <span className="text-[14px] font-semibold">{s.name}</span>
              <span className="text-[12px] text-green">+{POINTS.perSection}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <Button full onClick={() => navigate(`/learn/teach/${song.id}`)}>
            {t('hub.teach')}
          </Button>
          <button
            onClick={() => {
              setFinished(false)
              setSectionIndex(0)
              setStepIndex(0)
              setElapsed(0)
            }}
            className="h-11 text-[14px] font-semibold text-muted"
          >
            {t('play.again')}
          </button>
          <button
            onClick={() => navigate('/learn')}
            className="h-11 text-[14px] font-semibold text-muted"
          >
            {t('play.back')}
          </button>
        </div>
      </div>
    )
  }

  const nextChords = steps.slice(stepIndex + 1, stepIndex + 3).map((s) => s.chord)
  const songFraction = totalSteps
    ? (stepsBefore + stepIndex + Math.min(1, elapsed / stepSeconds)) / totalSteps
    : 0

  return (
    <div className="flex min-h-full flex-col">
      <header className="flex h-14 shrink-0 items-center gap-2 px-2">
        <button onClick={() => navigate('/learn')} aria-label={t('common.back')} className="p-2">
          <ChevronLeftIcon className="size-6" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-bold">{song.title}</p>
          <p className="truncate text-[11px] text-muted">
            {t('play.section', {
              name: section?.name ?? '',
              i: sectionIndex + 1,
              total: sections.length,
            })}
          </p>
        </div>
        <button
          onClick={() => setSound(!sound)}
          aria-label={t('play.sound')}
          className={cx('p-2', sound ? 'text-white' : 'text-muted')}
        >
          <SpeakerIcon className="size-5" muted={!sound} />
        </button>
      </header>

      {/* the chord you play now, and what is coming */}
      <div className="flex items-stretch gap-3 px-4 pt-2">
        <div className="flex h-32 flex-1 flex-col items-center justify-center rounded-xl border-2 border-green bg-green/10">
          <span className="text-[11px] font-bold uppercase tracking-wider text-green">
            {t('play.now')}
          </span>
          <span className="mt-1 text-[52px] font-bold leading-none tracking-[-0.03em]">
            {step?.chord}
          </span>
        </div>
        <div className="flex w-[88px] shrink-0 flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
            {t('play.next')}
          </span>
          {nextChords.map((chord, i) => (
            <div
              key={`${chord}-${i}`}
              className={cx(
                'flex h-[52px] items-center justify-center rounded-lg bg-surface2 text-[22px] font-bold',
                i === 1 && 'opacity-50'
              )}
            >
              {chord}
            </div>
          ))}
        </div>
      </div>

      {/* the line underneath */}
      <div className="mt-6 px-4">
        <p className="min-h-[56px] text-[20px] font-semibold leading-snug">
          {step?.lyric || step?.cue || ''}
        </p>
        <p className="mt-1 text-[14px] leading-snug text-muted">
          {steps[stepIndex + 1]?.lyric || steps[stepIndex + 1]?.cue || ''}
        </p>
      </div>

      <div className="mt-6 px-4">
        <ProgressBar value={songFraction} tone="white" />
      </div>

      {/* speed, loop, play */}
      <div className="mt-6 px-4">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">
          {t('play.speed')}
        </p>
        <div className="flex gap-2">
          {SPEEDS.map((s) => (
            <Chip key={s} active={speed === s} onClick={() => setSpeed(s)}>
              {s}×
            </Chip>
          ))}
        </div>
      </div>

      <div className="mt-3 px-4">
        <button
          onClick={() => setLoop(!loop)}
          aria-pressed={loop}
          className={cx(
            'inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium transition',
            loop ? 'bg-green text-black' : 'bg-surface2 text-white hover:bg-[#333]'
          )}
        >
          <LoopIcon className="size-4" />
          {t('play.loop')}
        </button>
      </div>

      <div className="mt-5 flex justify-center px-4">
        <button
          onClick={toggle}
          aria-label={playing ? t('player.pause') : t('player.play')}
          className="flex size-[72px] items-center justify-center rounded-full bg-white text-black"
        >
          {playing ? (
            <PauseIcon className="size-8" />
          ) : (
            <PlayIcon className="size-8 translate-x-0.5" />
          )}
        </button>
      </div>

      <div className="mt-auto px-4 pb-7 pt-6">
        <Button
          full
          variant="secondary"
          onClick={() => navigate(`/learn/tutors/${song.id}`)}
        >
          {t('play.stuck')}
        </Button>
      </div>
    </div>
  )
}
