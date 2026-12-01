import type { ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { PhoneFrame } from './components/shell/PhoneFrame'
import { PlainLayout } from './components/shell/PlainLayout'
import { PlayerEngine } from './components/shell/PlayerEngine'
import { ShellLayout } from './components/shell/ShellLayout'
import { Auth } from './screens/Auth'
import { Home } from './screens/Home'
import { Library } from './screens/Library'
import { NowPlaying } from './screens/NowPlaying'
import { PlaylistScreen } from './screens/Playlist'
import { Search } from './screens/Search'
import { Settings } from './screens/Settings'
import { Splash } from './screens/Splash'
import { BecomeTutor } from './screens/learn/BecomeTutor'
import { BookSession } from './screens/learn/BookSession'
import { BookingConfirmed } from './screens/learn/BookingConfirmed'
import { ChooseInstrument } from './screens/learn/ChooseInstrument'
import { ChordRunner } from './screens/learn/ChordRunner'
import { CreateGroup } from './screens/learn/CreateGroup'
import { DailyGoal } from './screens/learn/DailyGoal'
import { EventDetail } from './screens/learn/EventDetail'
import { EventsList } from './screens/learn/EventsList'
import { GroupDetail } from './screens/learn/GroupDetail'
import { GroupsList } from './screens/learn/GroupsList'
import { InstrumentHelper } from './screens/learn/InstrumentHelper'
import { LearnHub } from './screens/learn/LearnHub'
import { LiveSession } from './screens/learn/LiveSession'
import { PointsAndLevels } from './screens/learn/PointsAndLevels'
import { PlayAlong } from './screens/learn/PlayAlong'
import { PracticePrivacy } from './screens/learn/PracticePrivacy'
import { Pricing } from './screens/learn/Pricing'
import { RateSession } from './screens/learn/RateSession'
import { SendClip } from './screens/learn/SendClip'
import { StartingPoint } from './screens/learn/StartingPoint'
import { TutorDashboard } from './screens/learn/TutorDashboard'
import { TutorList } from './screens/learn/TutorList'
import { TutorProfile } from './screens/learn/TutorProfile'
import { useApp } from './store/useApp'

function RequireAuth({ children }: { children: ReactNode }) {
  const signedIn = useApp((s) => s.signedIn)
  if (!signedIn) return <Navigate to="/auth" replace />
  return <>{children}</>
}

/** The Learn tab runs the short setup once, then never again. */
function RequireOnboarding({ children }: { children: ReactNode }) {
  const done = useApp((s) => s.onboarding.done)
  if (!done) return <Navigate to="/learn/start/instrument" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <PhoneFrame>
      <PlayerEngine />
      <Routes>
        <Route element={<PlainLayout />}>
          <Route path="/" element={<Splash />} />
          <Route path="/auth" element={<Auth />} />
        </Route>

        <Route
          element={
            <RequireAuth>
              <PlainLayout />
            </RequireAuth>
          }
        >
          <Route path="/player/:songId" element={<NowPlaying />} />
          <Route path="/settings" element={<Settings />} />

          {/* getting started in Learn, shown once */}
          <Route path="/learn/start/instrument" element={<ChooseInstrument />} />
          <Route path="/learn/start/helper" element={<InstrumentHelper />} />
          <Route path="/learn/start/level" element={<StartingPoint />} />
          <Route path="/learn/start/goal" element={<DailyGoal />} />
          <Route path="/learn/start/privacy" element={<PracticePrivacy />} />

          {/* learning */}
          <Route path="/learn/play/:songId" element={<PlayAlong />} />

          {/* peer learning */}
          <Route path="/learn/tutors/:songId" element={<TutorList />} />
          <Route path="/learn/tutor/:tutorId" element={<TutorProfile />} />
          <Route path="/learn/tutor/:tutorId/book" element={<BookSession />} />
          <Route path="/learn/tutor/:tutorId/clip" element={<SendClip />} />
          <Route path="/learn/booking/:bookingId" element={<BookingConfirmed />} />
          <Route path="/learn/pricing" element={<Pricing />} />
          <Route path="/learn/session/:bookingId" element={<LiveSession />} />
          <Route path="/learn/session/:bookingId/rate" element={<RateSession />} />
          <Route path="/learn/teach/dashboard" element={<TutorDashboard />} />
          <Route path="/learn/teach/:songId" element={<BecomeTutor />} />

          {/* community, events and points */}
          <Route path="/learn/points" element={<PointsAndLevels />} />
          <Route path="/learn/game" element={<ChordRunner />} />
          <Route path="/learn/groups" element={<GroupsList />} />
          <Route path="/learn/groups/new" element={<CreateGroup />} />
          <Route path="/learn/groups/:groupId" element={<GroupDetail />} />
          <Route path="/learn/events" element={<EventsList />} />
          <Route path="/learn/events/:eventId" element={<EventDetail />} />
        </Route>

        <Route
          element={
            <RequireAuth>
              <ShellLayout />
            </RequireAuth>
          }
        >
          <Route path="/home" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/library" element={<Library />} />
          <Route path="/playlist/:playlistId" element={<PlaylistScreen />} />
          <Route
            path="/learn"
            element={
              <RequireOnboarding>
                <LearnHub />
              </RequireOnboarding>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </PhoneFrame>
  )
}
