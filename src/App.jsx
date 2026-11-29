import { useState, useEffect, lazy, Suspense } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { AmbientBackground } from './components/AmbientBackground'
import { Preloader } from './components/Preloader'
import { Navbar } from './components/Navbar'
import { HeroSlider } from './components/HeroSlider'
import { HighlightsBar } from './components/HighlightsBar'
import { InfoCardsSection } from './components/InfoCardsSection'
import { CampusEssentials } from './components/CampusEssentials'
import { CampusGallerySlider } from './components/CampusGallerySlider'
import { AdmissionsAndFooter } from './components/AdmissionsAndFooter'
import { usePortalState } from './data/portalStore'
import {
  AdmissionsModal,
  PortalModal,
  StoryModal,
  NoticeOrEventModal,
} from './components/Modals'

function lazyNamed(loader, exportName) {
  return lazy(() => loader().then((m) => ({ default: m[exportName] })))
}

const AboutPage = lazyNamed(() => import('./components/AboutPage'), 'AboutPage')
const AcademicsPage = lazyNamed(() => import('./components/AcademicsPage'), 'AcademicsPage')
const AdmissionsPage = lazyNamed(() => import('./components/AdmissionsPage'), 'AdmissionsPage')
const FacilitiesPage = lazyNamed(() => import('./components/FacilitiesPage'), 'FacilitiesPage')
const StudentLifePage = lazyNamed(() => import('./components/StudentLifePage'), 'StudentLifePage')
const GalleryPage = lazyNamed(() => import('./components/GalleryPage'), 'GalleryPage')
const NewsEventsPage = lazyNamed(() => import('./components/NewsEventsPage'), 'NewsEventsPage')
const ContactPage = lazyNamed(() => import('./components/ContactPage'), 'ContactPage')
const StudentPortal = lazyNamed(() => import('./components/StudentPortal'), 'StudentPortal')
const EmployeePortal = lazyNamed(() => import('./components/EmployeePortal'), 'EmployeePortal')
const PrincipalPortal = lazyNamed(() => import('./components/PrincipalPortal'), 'PrincipalPortal')

function resolveHashView() {
  const hash = window.location.hash
  if (hash === '#student-portal') return 'portal'
  if (hash === '#employee-portal') return 'employee'
  if (hash === '#principal-portal') return 'principal'
  if (hash === '#about-us' || hash === '#legacy' || hash === '#principal-message') {
    return 'about'
  }
  if (
    hash === '#academics' ||
    hash === '#curriculum' ||
    hash === '#streams' ||
    hash === '#methodology' ||
    hash === '#milestones'
  ) {
    return 'academics'
  }
  if (hash === '#admissions') {
    return 'admissions'
  }
  if (hash === '#facilities') {
    return 'facilities'
  }
  if (hash === '#student-life' || hash === '#clubs' || hash === '#houses') {
    return 'student-life'
  }
  if (hash === '#gallery') {
    return 'gallery'
  }
  if (hash === '#news-events') {
    return 'news-events'
  }
  if (hash === '#contact-us') {
    return 'contact'
  }
  return 'site'
}

const ROUTE_LABELS = {
  about: 'About Us',
  academics: 'Academics',
  admissions: 'Admissions',
  facilities: 'Facilities',
  'student-life': 'Student Life',
  gallery: 'Gallery',
  'news-events': 'News & Events',
  contact: 'Contact',
}

export default function App() {
  const [portalState] = usePortalState()
  const [loading, setLoading] = useState(true)
  const [loaderKey, setLoaderKey] = useState(0)
  const [view, setView] = useState(resolveHashView)
  const [loaderVariant, setLoaderVariant] = useState(() =>
    window.location.hash === '#student-portal'
      ? 'portal'
      : window.location.hash === '#employee-portal'
        ? 'employee'
        : window.location.hash === '#principal-portal'
          ? 'principal'
          : 'site'
  )
  const [admissionsOpen, setAdmissionsOpen] = useState(false)
  const [portalMode, setPortalMode] = useState(null)
  const [storyOpen, setStoryOpen] = useState(false)
  const [detailModal, setDetailModal] = useState(null)
  const [showTopBtn, setShowTopBtn] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 520)
    const onHashChange = () => setView(resolveHashView())
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  const handleReplayLoader = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setLoaderVariant(
      view === 'portal'
        ? 'portal'
        : view === 'employee'
          ? 'employee'
          : view === 'principal'
            ? 'principal'
            : 'site'
    )
    setLoaderKey((k) => k + 1)
    setLoading(true)
  }

  const handleNavigate = (nextView, targetHash) => {
    setView(nextView)
    if (targetHash) {
      window.history.replaceState(null, '', targetHash)
    }
    setTimeout(() => {
      if (
        targetHash &&
        targetHash !== '#home' &&
        targetHash !== '#about-us' &&
        targetHash !== '#academics' &&
        targetHash !== '#admissions' &&
        targetHash !== '#facilities' &&
        targetHash !== '#student-life' &&
        targetHash !== '#gallery' &&
        targetHash !== '#news-events' &&
        targetHash !== '#contact-us'
      ) {
        const el = document.querySelector(targetHash)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
          return
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 60)
  }

  const handleEnterStudentPortal = () => {
    setLoaderVariant('portal')
    setLoaderKey((k) => k + 1)
    setLoading(true)
    setView('portal')
    window.history.replaceState(null, '', '#student-portal')
    window.scrollTo({ top: 0 })
  }

  const handleEnterEmployeePortal = () => {
    setLoaderVariant('employee')
    setLoaderKey((k) => k + 1)
    setLoading(true)
    setView('employee')
    window.history.replaceState(null, '', '#employee-portal')
    window.scrollTo({ top: 0 })
  }

  const handleEnterPrincipalPortal = () => {
    setLoaderVariant('principal')
    setLoaderKey((k) => k + 1)
    setLoading(true)
    setView('principal')
    window.history.replaceState(null, '', '#principal-portal')
    window.scrollTo({ top: 0 })
  }

  const handleExitPortal = () => {
    setView('site')
    window.history.replaceState(null, '', '#home')
    window.scrollTo({ top: 0 })
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {loading && (
          <Preloader
            key={loaderKey}
            variant={loaderVariant}
            subtitle={
              loaderVariant === 'portal'
                ? 'Welcome back, Ananya Thomas'
                : loaderVariant === 'employee'
                  ? `Welcome back, ${portalState.profile.name}`
                  : loaderVariant === 'principal'
                    ? `Welcome back, ${portalState.principalProfile.name}`
                    : 'Senior Secondary School'
            }
            onComplete={() => setLoading(false)}
          />
        )}
      </AnimatePresence>

      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-[#f4f7fb] text-xs font-semibold tracking-wider text-[#384d70]">
            Loading view...
          </div>
        }
      >
        {view === 'portal' ? (
          <StudentPortal
            onExit={handleExitPortal}
            onReplayLoader={handleReplayLoader}
            ready={!loading}
          />
        ) : view === 'employee' ? (
          <EmployeePortal
            onExit={handleExitPortal}
            onReplayLoader={handleReplayLoader}
            ready={!loading}
          />
        ) : view === 'principal' ? (
          <PrincipalPortal
            onExit={handleExitPortal}
            onReplayLoader={handleReplayLoader}
            ready={!loading}
          />
        ) : (
          <div className="relative min-h-screen flex flex-col bg-[#f4f7fb] text-[#11264a] overflow-x-clip">
            <AmbientBackground />

            {/* Smooth Gold Scroll Progress Indicator */}
            <motion.div
              style={{ scaleX }}
              className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#f2c253] via-[#fae08a] to-[#dfa12c] origin-left z-[90] pointer-events-none"
            />

            <Navbar
              currentView={view}
              onNavigate={handleNavigate}
              onOpenAdmissions={() => setAdmissionsOpen(true)}
              onOpenPortal={(mode) => setPortalMode(mode)}
            />

            <main className="relative z-10 flex-1">
              {view === 'about' ? (
                <AboutPage
                  currentPage={ROUTE_LABELS[view]}
                  onGoHome={() => handleNavigate('site', '#home')}
                  onOpenStory={() => setStoryOpen(true)}
                  onExploreFacilities={() => handleNavigate('facilities', '#facilities')}
                />
              ) : view === 'academics' ? (
                <AcademicsPage
                  currentPage={ROUTE_LABELS[view]}
                  onGoHome={() => handleNavigate('site', '#home')}
                  onOpenAdmissions={() => setAdmissionsOpen(true)}
                />
              ) : view === 'admissions' ? (
                <AdmissionsPage
                  currentPage={ROUTE_LABELS[view]}
                  onGoHome={() => handleNavigate('site', '#home')}
                  onOpenAdmissions={() => setAdmissionsOpen(true)}
                />
              ) : view === 'facilities' ? (
                <FacilitiesPage
                  currentPage={ROUTE_LABELS[view]}
                  onGoHome={() => handleNavigate('site', '#home')}
                />
              ) : view === 'student-life' ? (
                <StudentLifePage
                  currentPage={ROUTE_LABELS[view]}
                  onGoHome={() => handleNavigate('site', '#home')}
                  onExploreGallery={() => handleNavigate('gallery', '#gallery')}
                />
              ) : view === 'gallery' ? (
                <GalleryPage
                  currentPage={ROUTE_LABELS[view]}
                  onGoHome={() => handleNavigate('site', '#home')}
                />
              ) : view === 'news-events' ? (
                <NewsEventsPage
                  currentPage={ROUTE_LABELS[view]}
                  onGoHome={() => handleNavigate('site', '#home')}
                />
              ) : view === 'contact' ? (
                <ContactPage
                  currentPage={ROUTE_LABELS[view]}
                  onGoHome={() => handleNavigate('site', '#home')}
                />
              ) : (
                <>
                  <HeroSlider
                    ready={!loading}
                    onOpenAdmissions={() => setAdmissionsOpen(true)}
                    onOpenStory={() => setStoryOpen(true)}
                  />

                  <HighlightsBar ready={!loading} />

                  <InfoCardsSection
                    onOpenAbout={() => handleNavigate('about', '#about-us')}
                    onOpenNotices={() => setDetailModal({ type: 'notices-all' })}
                    onSelectNotice={(item) =>
                      setDetailModal({ type: 'notice', item })
                    }
                    onSelectEvent={(item) =>
                      setDetailModal({ type: 'event', item })
                    }
                  />

                  <CampusEssentials
                    onOpenAdmissions={() => setAdmissionsOpen(true)}
                  />

                  <CampusGallerySlider />
                </>
              )}

              <AdmissionsAndFooter
                showCta={view === 'site'}
                onNavigate={handleNavigate}
                onOpenAdmissions={() => setAdmissionsOpen(true)}
                onOpenPortal={(mode) => setPortalMode(mode)}
                onReplayLoader={handleReplayLoader}
              />
            </main>

            {/* Smooth Back-to-Top Floating Button */}
            <AnimatePresence>
              {showTopBtn && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.8, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 12 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  aria-label="Scroll back to top"
                  className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#0c234b] text-[#f2c253] shadow-[0_10px_25px_rgba(12,35,75,0.35)] border border-[#f2c253]/40 flex items-center justify-center hover:bg-[#14356d] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <ArrowUp className="w-5 h-5" />
                </motion.button>
              )}
            </AnimatePresence>

            <AdmissionsModal
              open={admissionsOpen}
              onClose={() => setAdmissionsOpen(false)}
            />
            <PortalModal
              mode={portalMode}
              onClose={() => setPortalMode(null)}
              onStudentLogin={handleEnterStudentPortal}
              onEmployeeLogin={handleEnterEmployeePortal}
              onPrincipalLogin={handleEnterPrincipalPortal}
              employeeName={portalState.profile.name}
              employeeId={portalState.profile.empId}
              principalId={portalState.principalProfile.empId}
              principalEmail={portalState.principalProfile.email}
            />
            <StoryModal open={storyOpen} onClose={() => setStoryOpen(false)} />
            <NoticeOrEventModal
              modalState={detailModal}
              onClose={() => setDetailModal(null)}
            />
          </div>
        )}
      </Suspense>
    </MotionConfig>
  )
}
