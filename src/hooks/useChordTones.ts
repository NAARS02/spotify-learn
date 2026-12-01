import { useCallback, useEffect, useRef } from 'react'

const SEMITONES: Record<string, number> = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5,
  'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11,
}

const QUALITIES: Record<string, number[]> = {
  '': [0, 4, 7],
  m: [0, 3, 7],
  '7': [0, 4, 7, 10],
  m7: [0, 3, 7, 10],
  maj7: [0, 4, 7, 11],
}

/** Chord name to frequencies, rooted around C3. */
export function chordFrequencies(chord: string): number[] {
  const match = /^([A-G][#b]?)(m7|maj7|m|7)?$/.exec(chord.trim())
  if (!match) return []
  const root = SEMITONES[match[1]]
  const intervals = QUALITIES[match[2] ?? ''] ?? QUALITIES['']
  if (root === undefined) return []
  return intervals.map((i) => 440 * Math.pow(2, (48 + root + i - 69) / 12))
}

/**
 * Plays simple chord tones with the Web Audio API so play-along has sound
 * without any real recording. The context is created on first use, which is
 * always a tap, so browsers allow it.
 */
export function useChordTones(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null)

  useEffect(
    () => () => {
      try {
        void ctxRef.current?.close()
      } catch {
        /* nothing to clean up */
      }
    },
    []
  )

  return useCallback(
    (chord: string, seconds = 1.1) => {
      if (!enabled) return
      try {
        if (!ctxRef.current) ctxRef.current = new AudioContext()
        const ctx = ctxRef.current
        if (ctx.state === 'suspended') void ctx.resume()

        const now = ctx.currentTime
        const master = ctx.createGain()
        master.gain.setValueAtTime(0.0001, now)
        master.gain.linearRampToValueAtTime(0.16, now + 0.02)
        master.gain.exponentialRampToValueAtTime(0.0001, now + seconds)
        master.connect(ctx.destination)

        for (const freq of chordFrequencies(chord)) {
          const osc = ctx.createOscillator()
          osc.type = 'triangle'
          osc.frequency.setValueAtTime(freq, now)
          osc.connect(master)
          osc.start(now)
          osc.stop(now + seconds)
        }
      } catch {
        /* audio is a nice-to-have: never break the demo over it */
      }
    },
    [enabled]
  )
}
