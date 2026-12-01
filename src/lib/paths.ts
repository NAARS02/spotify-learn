/**
 * Where "Learn this song" should go. First-time learners get the short
 * getting-started flow, and the song they tapped is carried through it.
 */
export function learnPathFor(songId: string, onboardingDone: boolean) {
  return onboardingDone
    ? `/learn/play/${songId}`
    : `/learn/start/instrument?song=${encodeURIComponent(songId)}`
}
