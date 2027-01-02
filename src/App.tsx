import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Component, lazy, Suspense, useEffect, useRef, type ReactNode } from 'react';
import { Navigation } from '@/components/Navigation';
import { updateHead } from './metadata';
import { starts } from './data/starts';
const PracticeStart = lazy(() => import('./pages/PracticeStart').then(m => ({default:m.PracticeStart})));

const HomePage = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })));
const ExerciseLibraryPage = lazy(() =>
  import('@/pages/ExerciseLibraryPage').then((m) => ({ default: m.ExerciseLibraryPage })),
);
const ExerciseDetailPage = lazy(() =>
  import('@/pages/ExerciseDetailPage').then((m) => ({ default: m.ExerciseDetailPage })),
);
const ExerciseIntelligencePage = lazy(() =>
  import('@/pages/ExerciseIntelligencePage').then((m) => ({ default: m.ExerciseIntelligencePage })),
);
const MovementVisualizerPage = lazy(() =>
  import('@/pages/MovementVisualizerPage').then((m) => ({ default: m.MovementVisualizerPage })),
);
const AIYogaCoachPage = lazy(() =>
  import('@/pages/AIYogaCoachPage').then((m) => ({ default: m.AIYogaCoachPage })),
);
const PostureLabPage = lazy(() => import('@/pages/LabPages').then((m) => ({ default: m.PostureLabPage })));
const FlexibilityLabPage = lazy(() => import('@/pages/LabPages').then((m) => ({ default: m.FlexibilityLabPage })));
const MobilityLabPage = lazy(() => import('@/pages/LabPages').then((m) => ({ default: m.MobilityLabPage })));
const RecoveryLabPage = lazy(() => import('@/pages/LabPages').then((m) => ({ default: m.RecoveryLabPage })));
const BreathingLabPage = lazy(() => import('@/pages/StudioPages').then((m) => ({ default: m.BreathingLabPage })));
const MeditationStudioPage = lazy(() =>
  import('@/pages/StudioPages').then((m) => ({ default: m.MeditationStudioPage })),
);
const SleepStudioPage = lazy(() => import('@/pages/StudioPages').then((m) => ({ default: m.SleepStudioPage })));
const FocusStudioPage = lazy(() => import('@/pages/StudioPages').then((m) => ({ default: m.FocusStudioPage })));
const WellnessAssessmentPage = lazy(() =>
  import('@/pages/WellnessAssessmentPage').then((m) => ({ default: m.WellnessAssessmentPage })),
);
const RoutineBuilderPage = lazy(() =>
  import('@/pages/RoutineBuilderPage').then((m) => ({ default: m.RoutineBuilderPage })),
);
const HabitIntelligencePage = lazy(() =>
  import('@/pages/TrackingPages').then((m) => ({ default: m.HabitIntelligencePage })),
);
const ProgressIntelligencePage = lazy(() =>
  import('@/pages/TrackingPages').then((m) => ({ default: m.ProgressIntelligencePage })),
);
const WellnessScorePage = lazy(() =>
  import('@/pages/WellnessScorePage').then((m) => ({ default: m.WellnessScorePage })),
);
const GoalPlannerPage = lazy(() =>
  import('@/pages/GoalPlannerPage').then((m) => ({ default: m.GoalPlannerPage })),
);
const SessionBuilderPage = lazy(() =>
  import('@/pages/SessionBuilderPage').then((m) => ({ default: m.SessionBuilderPage })),
);
const GlobalYogaAIPage = lazy(() =>
  import('@/pages/AICoachAndDashboard').then((m) => ({ default: m.GlobalYogaAIPage })),
);
const WellnessOSPage = lazy(() =>
  import('@/pages/AICoachAndDashboard').then((m) => ({ default: m.WellnessOSPage })),
);
const NutritionPage = lazy(() => import('@/pages/NutritionPage').then((m) => ({ default: m.NutritionPage })));
const AIToolsPage = lazy(() => import('@/pages/IndexPages').then((m) => ({ default: m.AIToolsPage })));
const ProgramsPage = lazy(() => import('@/pages/IndexPages').then((m) => ({ default: m.ProgramsPage })));
const CoursesPage = lazy(() => import('@/pages/CoursePages').then((m) => ({ default: m.CoursesPage })));
const CourseDetailPage = lazy(() => import('@/pages/CoursePages').then((m) => ({ default: m.CourseDetailPage })));
const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));

class PracticeBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="section-padding pt-28" role="alert">
        <h1 className="font-display text-3xl mb-4">This page couldn’t load</h1>
        <button className="btn-primary mr-6" onClick={() => window.location.reload()}>
          Try again
        </button>
        <a className="underline" href="/sitemap">
          Browse the site map
        </a>
      </div>
    );
  }
}

function Layout() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname && !hash) {
      document.getElementById('practice-content')?.focus({ preventScroll: true });
    }
    previousPath.current = pathname;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
    const controller = new AbortController();
    void updateHead(pathname.replace(/\/+$/, '') || '/', controller.signal);
    return () => controller.abort();
  }, [pathname, hash]);
  return (
    <>
      <Navigation />
      <main id="practice-content" tabIndex={-1} className="pb-16 lg:pb-0">
        <PracticeBoundary key={pathname}>
          <Suspense
            fallback={
              <div className="pt-32 px-8 lg:pl-80" role="status">
                Loading practice…
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              {starts.map(group => <Route key={group.slug} path={'/'+group.slug} element={<PracticeStart group={group} />} />)}
              <Route path="/ai-tools" element={<AIToolsPage />} />
              <Route path="/exercises" element={<ExerciseLibraryPage />} />
              <Route path="/exercise/:id" element={<ExerciseDetailPage />} />
              <Route path="/ai-yoga-coach" element={<AIYogaCoachPage />} />
              <Route path="/exercise-intelligence" element={<ExerciseIntelligencePage />} />
              <Route path="/movement-visualizer" element={<MovementVisualizerPage />} />
              <Route path="/posture-lab" element={<PostureLabPage />} />
              <Route path="/flexibility-lab" element={<FlexibilityLabPage />} />
              <Route path="/mobility-lab" element={<MobilityLabPage />} />
              <Route path="/breathing-lab" element={<BreathingLabPage />} />
              <Route path="/meditation-studio" element={<MeditationStudioPage />} />
              <Route path="/wellness-assessment" element={<WellnessAssessmentPage />} />
              <Route path="/routine-builder" element={<RoutineBuilderPage />} />
              <Route path="/habit-intelligence" element={<HabitIntelligencePage />} />
              <Route path="/recovery-lab" element={<RecoveryLabPage />} />
              <Route path="/sleep-studio" element={<SleepStudioPage />} />
              <Route path="/focus-studio" element={<FocusStudioPage />} />
              <Route path="/nutrition" element={<NutritionPage />} />
              <Route path="/wellness-score" element={<WellnessScorePage />} />
              <Route path="/progress-intelligence" element={<ProgressIntelligencePage />} />
              <Route path="/goal-planner" element={<GoalPlannerPage />} />
              <Route path="/session-builder" element={<SessionBuilderPage />} />
              <Route path="/globalyoga-ai" element={<GlobalYogaAIPage />} />
              <Route path="/wellness-os" element={<WellnessOSPage />} />
              <Route path="/programs" element={<ProgramsPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/:id" element={<CourseDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route
                path="*"
                element={
                  <div className="pt-32 px-8 lg:pl-80">
                    <h1>Page not found</h1>
                    <Link to="/">Go home</Link>
                  </div>
                }
              />
            </Routes>
          </Suspense>
        </PracticeBoundary>
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
