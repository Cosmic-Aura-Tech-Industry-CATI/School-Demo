import { useState, useEffect } from 'react'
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
import { AboutPage } from './components/AboutPage'
import { AcademicsPage } from './components/AcademicsPage'
import { AdmissionsPage } from './components/AdmissionsPage'
import { StudentPortal } from './components/StudentPortal'
import {
  AdmissionsModal,
  PortalModal,
  StoryModal,
  NoticeOrEventModal,
} from './components/Modals'

function resolveHashView() {
  const hash = window.location.hash
  if (hash === '#student-portal') return 'portal'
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
  return 'site'
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [loaderKey, setLoaderKey] = useState(0)
  const [view, setView] = useState(resolveHashView)
  const [loaderVariant, setLoaderVariant] = useState(() =>
    window.location.hash === '#student-portal' ? 'portal' : 'site'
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
    setLoaderVariant(view === 'portal' ? 'portal' : 'site')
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
        targetHash !== '#admissions'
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
                : 'Senior Secondary School'
            }
            onComplete={() => setLoading(false)}
          />
        )}
      </AnimatePresence>

      {view === 'portal' ? (
        <StudentPortal
          onExit={handleExitPortal}
          onReplayLoader={handleReplayLoader}
          ready={!loading}
        />
      ) : (
        <div className="relative min-h-screen flex flex-col bg-[#f4f7fb] text-[#11264a]">
          <AmbientBackground />

          {/* Smooth Gold Scroll Progress Indicator */}
          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#f2c253] via-[#fae08a] to-[#dfa12c] origin-left z-[60] pointer-events-none"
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
                onGoHome={() => handleNavigate('site', '#home')}
                onOpenStory={() => setStoryOpen(true)}
                onExploreFacilities={() => handleNavigate('site', '#gallery')}
              />
            ) : view === 'academics' ? (
              <AcademicsPage
                onGoHome={() => handleNavigate('site', '#home')}
                onOpenAdmissions={() => setAdmissionsOpen(true)}
              />
            ) : view === 'admissions' ? (
              <AdmissionsPage
                onGoHome={() => handleNavigate('site', '#home')}
                onOpenAdmissions={() => setAdmissionsOpen(true)}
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
          />
          <StoryModal open={storyOpen} onClose={() => setStoryOpen(false)} />
          <NoticeOrEventModal
            modalState={detailModal}
            onClose={() => setDetailModal(null)}
          />
        </div>
      )}
    </MotionConfig>
  )
}
