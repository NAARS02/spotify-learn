import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { Button, Meta, cx } from '../../components/ui/primitives'
import { POINTS } from '../../data/points'
import { getSong } from '../../data/songs'
import { useChordTones } from '../../hooks/useChordTones'
import { useT } from '../../i18n'
import { firstSongFor } from '../../lib/onboarding'
import { useApp } from '../../store/useApp'

const RUN_SECONDS = 60
const SPAWN_MS = 1500
/** How long an obstacle takes to cross the whole track. */
const TRAVEL_MS = 3000
/** When it is level with the runner, as a share of the crossing. */
const HIT_MS = 2320
const WINDOW_MS = 420

type Obstacle = {
  id: number
  chord: string
  spawnAt: number
  state: 'pending' | 'cleared' | 'missed'
}

/**
 * Chord Runner. The runner moves along a track and chords come at them; tap the
 * matching chord button to jump it and collect a coin.
 *
 * A future version could listen through the microphone and let the real
 * instrument do the jumping instead of a button. Not built here.
 */
export function ChordRunner() {
  const t = useT()
  const navigate = useNavigate()

  const currentSongId = useApp((s) => s.learn.currentSongId)
  const instrument = useApp((s) => s.onboarding.instrument)
  const game = useApp((s) => s.game)
  const plan = useApp((s) => s.billing.plan)
  const startGameRun = useApp((s) => s.startGameRun)
  const endGameRun = useApp((s) => s.endGameRun)

  const songId = currentSongId ?? firstSongFor(instrument, null)
  const song = getSong(songId)
  const chords = useMemo(() => (song?.learn?.chords ?? ['C', 'F', 'G']).slice(0, 4), [song])

  const [phase, setPhase] = useState<'intro' | 'running' | 'over' | 'noRuns'>('intro')
  const [obstacles, setObstacles] = useState<Obstacle[]>([])
  const [coins, setCoins] = useState(0)
  const [left, setLeft] = useState(RUN_SECONDS)
  const [jumping, setJumping] = useState(false)
  const [earned, setEarned] = useState(0)
  const nextId = useRef(1)
  /** Obstacles live in a ref so timers can resolve them without update-function side effects. */
  const obsRef = useRef<Obstacle[]>([])
  const missRef = useRef<Record<string, number>>({})
  const playChord = useChordTones(true)

  const sync = useCallback(() => setObstacles([...obsRef.current]), [])

  const today = new Date().toISOString().slice(0, 10)
  const runsUsed = game.day === today ? game.runsUsed : 0
  const runsLeft = Math.max(0, POINTS.gameRunsPerDay - runsUsed)
  const unlimited = plan === 'monthly'

  // spawn obstacles
  useEffect(() => {
    if (phase !== 'running') return
    const spawn = () => {
      obsRef.current = [
        ...obsRef.current.slice(-6),
        {
          id: nextId.current++,
          chord: chords[Math.floor(Math.random() * chords.length)],
          spawnAt: performance.now(),
          state: 'pending',
        },
      ]
      sync()
    }
    spawn()
    const id = window.setInterval(spawn, SPAWN_MS)
    return () => window.clearInterval(id)
  }, [phase, chords, sync])

  // anything that goes past unjumped counts as a miss
  useEffect(() => {
    if (phase !== 'running') return
    const id = window.setInterval(() => {
      const now = performance.now()
      let changed = false
      for (const o of obsRef.current) {
        if (o.state === 'pending' && now - (o.spawnAt + HIT_MS) > WINDOW_MS) {
          o.state = 'missed'
          missRef.current[o.chord] = (missRef.current[o.chord] ?? 0) + 1
          changed = true
        }
      }
      if (changed) sync()
    }, 150)
    return () => window.clearInterval(id)
  }, [phase, sync])

  // the clock
  useEffect(() => {
    if (phase !== 'running') return
    const id = window.setInterval(() => setLeft((prev) => prev - 1), 1000)
    return () => window.clearInterval(id)
  }, [phase])

  useEffect(() => {
    if (phase === 'running' && left <= 0) {
      setPhase('over')
      setEarned(endGameRun(coins))
    }
  }, [left, phase, coins, endGameRun])

  const tap = useCallback(
    (chord: string) => {
      if (phase !== 'running') return
      const now = performance.now()
      let best: Obstacle | null = null
      let bestDistance = Infinity
      for (const o of obsRef.current) {
        if (o.state !== 'pending') continue
        const distance = Math.abs(o.spawnAt + HIT_MS - now)
        if (distance < bestDistance) {
          bestDistance = distance
          best = o
        }
      }
      // Too early or too late to jump it, or the wrong chord: nothing happens.
      if (!best || bestDistance > WINDOW_MS || best.chord !== chord) return

      best.state = 'cleared'
      sync()
      setCoins((c) => c + 1)
      setJumping(true)
      playChord(chord, 0.5)
      window.setTimeout(() => setJumping(false), 380)
    },
    [phase, playChord, sync]
  )

  function begin() {
    if (!startGameRun()) {
      setPhase('noRuns')
      return
    }
    obsRef.current = []
    missRef.current = {}
    setObstacles([])
    setCoins(0)
    setLeft(RUN_SECONDS)
    setEarned(0)
    setPhase('running')
  }

  const worstChord = Object.entries(missRef.current).sort((a, b) => b[1] - a[1])[0]?.[0]

  if (phase === 'intro' || phase === 'noRuns') {
    return (
      <div className="flex min-h-full flex-col">
        <TopBar title={t('game.title')} onBack={() => navigate('/learn')} />
        <div className="px-4">
          <p className="text-[14px] leading-relaxed text-muted">{t('game.sub')}</p>
          <p className="mt-4 text-[13px] text-muted">{t('game.song', { song: song?.title ?? '' })}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {chords.map((chord) => (
              <span
                key={chord}
                className="flex h-12 min-w-12 items-center justify-center rounded-lg bg-surface2 px-3 text-[18px] font-bold"
              >
                {chord}
              </span>
            ))}
          </div>

          <p className="mt-6 text-[13px] font-semibold text-green">
            {unlimited
              ? t('game.unlimited')
              : t('game.runsLeft', { n: runsLeft, total: POINTS.gameRunsPerDay })}
          </p>
          {game.best > 0 && <Meta className="mt-1">{t('game.best', { n: game.best })}</Meta>}

          {phase === 'noRuns' && (
            <div className="mt-5 rounded-lg bg-surface p-4">
              <p className="text-[14px] leading-relaxed">{t('game.noRuns')}</p>
              <button
                onClick={() => navigate('/learn/pricing')}
                className="mt-3 text-[13px] font-semibold text-green underline"
              >
                {t('game.getPlan')}
              </button>
            </div>
          )}
        </div>

        <div className="mt-auto px-4 pb-7 pt-8">
          <Button full disabled={!unlimited && runsLeft === 0} onClick={begin}>
            {t('game.start')}
          </Button>
        </div>
      </div>
    )
  }

  if (phase === 'over') {
    return (
      <div className="flex min-h-full flex-col">
        <TopBar title={t('game.over')} onBack={() => navigate('/learn')} />
        <div className="px-4">
          <p className="text-[32px] font-bold leading-none tracking-[-0.02em]">
            {t('game.result', { coins, points: earned })}
          </p>
          <Meta className="mt-2">{t('game.best', { n: Math.max(game.best, coins) })}</Meta>
          {earned === 0 && coins > 0 && (
            <p className="mt-3 text-[13px] text-muted">{t('game.capped')}</p>
          )}

          <p className="mt-6 text-[14px] leading-relaxed">
            {worstChord ? t('game.missed', { chord: worstChord }) : t('game.clean')}
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-3 px-4 pb-7 pt-8">
          {worstChord ? (
            <Button full onClick={() => navigate(`/learn/play/${songId}`)}>
              {t('game.practise')}
            </Button>
          ) : (
            <Button full onClick={begin}>
              {t('game.again')}
            </Button>
          )}
          {worstChord && (
            <button onClick={begin} className="h-11 text-[14px] font-semibold text-muted">
              {t('game.again')}
            </button>
          )}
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

  return (
    <div className="flex min-h-full flex-col">
      <TopBar
        title={t('game.title')}
        onBack={() => navigate('/learn')}
        right={
          <span className="pr-3 text-[13px] font-semibold tabular-nums">
            {t('game.seconds', { n: Math.max(0, left) })}
          </span>
        }
      />

      <div className="flex items-baseline justify-between px-4 pb-2">
        <span className="text-[20px] font-bold tabular-nums">{t('game.coins', { n: coins })}</span>
        <Meta>{song?.title}</Meta>
      </div>

      {/* the track */}
      <div className="relative mx-4 h-[220px] overflow-hidden rounded-xl bg-surface">
        <div className="absolute inset-x-0 bottom-12 h-[2px] bg-white/15" />

        {/* the runner */}
        <div
          className={cx(
            'absolute bottom-12 left-9 size-10 rounded-md bg-green transition-transform duration-300',
            jumping ? '-translate-y-14' : 'translate-y-0'
          )}
          style={{ transitionTimingFunction: 'cubic-bezier(0.3, 1.4, 0.5, 1)' }}
        />

        {/* chords coming at you */}
        {obstacles.map((o) => (
          <div
            key={o.id}
            className="runner-pass absolute bottom-12"
            style={{ animationDuration: `${TRAVEL_MS}ms` }}
          >
            {o.state === 'cleared' ? (
              <span className="coin-pop flex size-7 items-center justify-center rounded-full bg-green text-[11px] font-bold text-black">
                +1
              </span>
            ) : (
              <span
                className={cx(
                  'flex h-11 w-12 items-center justify-center rounded-md text-[18px] font-bold',
                  o.state === 'missed'
                    ? 'bg-surface2 text-muted line-through'
                    : 'bg-white text-black'
                )}
              >
                {o.chord}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* tap the chord to jump it. A later version could listen to the real instrument. */}
      <div className="mt-6 grid grid-cols-2 gap-3 px-4">
        {chords.map((chord) => (
          <button
            key={chord}
            onClick={() => tap(chord)}
            className="h-16 rounded-xl bg-surface2 text-[24px] font-bold transition active:scale-[0.97] active:bg-green active:text-black"
          >
            {chord}
          </button>
        ))}
      </div>

      <div className="mt-auto px-4 pb-7 pt-6">
        <Meta className="text-center">{t('game.sub')}</Meta>
      </div>
    </div>
  )
}
