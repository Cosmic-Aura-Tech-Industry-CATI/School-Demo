import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Megaphone,
  User,
  Briefcase,
  Phone,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react'
import { NAV_ITEMS } from '../data/schoolData'
import { SchoolCrest } from './SchoolCrest'

export function Navbar({
  onOpenAdmissions,
  onOpenPortal,
  currentView = 'site',
  onNavigate,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [activeNav, setActiveNav] = useState(
    currentView === 'about'
      ? 'About Us'
      : currentView === 'academics'
        ? 'Academics'
        : currentView === 'admissions'
          ? 'Admissions'
          : currentView === 'facilities'
            ? 'Facilities'
            : currentView === 'student-life'
              ? 'Student Life'
              : currentView === 'gallery'
                ? 'Gallery'
                : currentView === 'news-events'
                  ? 'News & Events'
                  : currentView === 'contact'
                    ? 'Contact'
                    : 'Home'
  )
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileAccordion, setMobileAccordion] = useState(null)

  useEffect(() => {
    setActiveNav(
      currentView === 'about'
        ? 'About Us'
        : currentView === 'academics'
          ? 'Academics'
          : currentView === 'admissions'
            ? 'Admissions'
            : currentView === 'facilities'
              ? 'Facilities'
              : currentView === 'student-life'
                ? 'Student Life'
                : currentView === 'gallery'
                  ? 'Gallery'
                  : currentView === 'news-events'
                    ? 'News & Events'
                    : currentView === 'contact'
                      ? 'Contact'
                      : 'Home'
    )
  }, [currentView])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, item, customHref) => {
    const targetHref = customHref || item.href
    setActiveNav(item.label)
    setOpenDropdown(null)
    setMobileOpen(false)

    if (item.label === 'About Us') {
      e.preventDefault()
      onNavigate?.('about', targetHref)
      return
    }

    if (item.label === 'Academics') {
      e.preventDefault()
      onNavigate?.('academics', targetHref)
      return
    }

    if (item.label === 'Admissions') {
      e.preventDefault()
      onNavigate?.('admissions', targetHref)
      return
    }

    if (item.label === 'Facilities') {
      e.preventDefault()
      onNavigate?.('facilities', targetHref)
      return
    }

    if (item.label === 'Student Life') {
      e.preventDefault()
      onNavigate?.('student-life', targetHref)
      return
    }

    if (item.label === 'Gallery') {
      e.preventDefault()
      onNavigate?.('gallery', targetHref)
      return
    }

    if (item.label === 'News & Events') {
      e.preventDefault()
      onNavigate?.('news-events', targetHref)
      return
    }

    if (item.label === 'Contact') {
      e.preventDefault()
      onNavigate?.('contact', targetHref)
      return
    }

    if (currentView !== 'site') {
      e.preventDefault()
      onNavigate?.('site', targetHref)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-gradient-to-r from-[#081a3a] via-[#0e2958] to-[#091d42] text-white text-xs sm:text-[13px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          {/* Left Announcement + Frosted Apply Now Pill */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#f2c253]/15 text-[#f2c253] shrink-0">
              <Megaphone className="w-3.5 h-3.5" />
            </span>
            <span className="truncate font-medium text-slate-100">
              Admissions Open for Academic Session 2025–26
            </span>
            <span className="hidden sm:inline text-white/25">|</span>
            <button
              type="button"
              onClick={onOpenAdmissions}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 hover:bg-[#f2c253] text-white hover:text-[#0c234b] border border-white/25 hover:border-[#f2c253] font-semibold text-xs transition-all group cursor-pointer shrink-0"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Right Quick Portals */}
          <div className="hidden md:flex items-center gap-5 text-slate-200 font-medium">
            <button
              type="button"
              onClick={() => onOpenPortal('student')}
              className="inline-flex items-center gap-1.5 hover:text-[#f9d877] transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5 text-[#f2c253]" />
              <span>Student Login</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenPortal('employee')}
              className="inline-flex items-center gap-1.5 hover:text-[#f9d877] transition-colors cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5 text-[#f2c253]" />
              <span>Employee Portal</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('contact', '#contact-us')}
              className="inline-flex items-center gap-1.5 hover:text-[#f9d877] transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#f2c253]" />
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <nav
        className={`transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-slate-200/75 ${
          scrolled
            ? 'shadow-[0_8px_30px_rgba(12,35,75,0.1)] py-2'
            : 'shadow-sm py-2.5 sm:py-3'
        }`}
        aria-label="Primary Navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo + School Title */}
          <a
            href="#home"
            onClick={(e) => {
              setActiveNav('Home')
              if (currentView !== 'site') {
                e.preventDefault()
                onNavigate?.('site', '#home')
              }
            }}
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          >
            <SchoolCrest className="w-11 h-11 sm:w-13 sm:h-13 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight">
              <div className="font-crest text-lg sm:text-[22px] font-bold tracking-wide text-[#0c234b]">
                MARY JESUS
              </div>
              <div className="text-[9.5px] sm:text-[11px] font-semibold tracking-[0.2em] text-[#294473] uppercase">
                Senior Secondary School
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.label
              const hasDropdown = Boolean(item.dropdown)

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasDropdown && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-[14px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#112d5e] text-white shadow-sm font-semibold'
                        : 'text-[#1c3258] hover:text-[#0c234b] hover:bg-[#edf2fa]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasDropdown && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          openDropdown === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </a>

                  <AnimatePresence>
                    {hasDropdown && openDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute left-0 top-full pt-2 w-56 z-50"
                      >
                        <div className="bg-white rounded-xl shadow-[0_14px_34px_rgba(12,35,75,0.14)] border border-slate-100 py-2 overflow-hidden">
                          {item.dropdown.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              onClick={(e) => handleNavClick(e, item, sub.href)}
                              className="block px-4 py-2.5 text-[13.5px] font-medium text-[#1b335c] hover:bg-[#f2f6fc] hover:text-[#0c234b] hover:pl-5 transition-all"
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenAdmissions}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#f2c253] to-[#dfa12c] text-[#0c234b] text-xs font-bold shadow-sm"
            >
              Apply Now
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg text-[#0c234b] hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="xl:hidden overflow-hidden bg-white border-t border-slate-100"
            >
              <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const hasDropdown = Boolean(item.dropdown)
                  const isOpen = mobileAccordion === item.label
                  return (
                    <div key={item.label} className="border-b border-slate-100/70 last:border-none pb-1">
                      <div className="flex items-center justify-between">
                        <a
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item)}
                          className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-semibold ${
                            activeNav === item.label
                              ? 'bg-[#112d5e] text-white'
                              : 'text-[#11264a] hover:bg-slate-50'
                          }`}
                        >
                          {item.label}
                        </a>
                        {hasDropdown && (
                          <button
                            type="button"
                            onClick={() => setMobileAccordion(isOpen ? null : item.label)}
                            className="p-2.5 text-slate-500"
                            aria-label={`Expand ${item.label}`}
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                            />
                          </button>
                        )}
                      </div>
                      {hasDropdown && isOpen && (
                        <div className="pl-5 py-1 space-y-1">
                          {item.dropdown.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              onClick={(e) => handleNavClick(e, item, sub.href)}
                              className="block py-1.5 text-xs font-medium text-slate-600 hover:text-[#0c234b]"
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}

                <div className="pt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenPortal('student')
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#0c234b] text-white text-xs font-semibold"
                  >
                    <User className="w-3.5 h-3.5 text-[#f2c253]" />
                    Student Login
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      onOpenPortal('employee')
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-[#0c234b]/20 text-[#0c234b] text-xs font-semibold"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    Employee Portal
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
