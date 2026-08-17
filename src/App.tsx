import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion'
import { motion } from 'motion/react'
import ContactSales from './ContactSales'
import StartTrial from './StartTrial'
import WatchDemo from './WatchDemo'
import ContactEngineering from './ContactEngineering'
import newDrumLogo from './assets/new_drum.png'
import itonaVideo from './assets/ITONA.mp4'

function ItonaHeroSection() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 96
    window.history.replaceState(null, '', `#${id}`)
    window.scrollTo({ top, behavior: 'smooth' })
  }

  useEffect(() => {
    if (!mobileNavOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileNavOpen])

  return (
    <section
      className="relative w-full min-h-[680px] sm:min-h-[640px] text-white overflow-hidden"
      id="home"
      style={{
        backgroundColor: '#071a2a',
        backgroundImage:
          "radial-gradient(900px 520px at 18% 28%, rgba(24, 225, 210, 0.26), rgba(24, 225, 210, 0) 60%), radial-gradient(820px 520px at 88% 22%, rgba(0, 140, 255, 0.20), rgba(0, 140, 255, 0) 58%), linear-gradient(90deg, rgba(0, 190, 170, 0.18), rgba(7, 26, 42, 0.0) 45%, rgba(7, 26, 42, 0.92) 100%), linear-gradient(135deg, rgba(0, 120, 255, 0.10), rgba(0, 170, 220, 0.06))",
      }}
    >
      <div className="absolute inset-0 bg-black/10" />
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.38) 1px, rgba(255,255,255,0) 2px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.22]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.55) 1.1px, rgba(255,255,255,0) 2.6px)',
          backgroundSize: '10px 10px',
          maskImage:
            'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.85) 62%, rgba(0,0,0,1) 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.85) 62%, rgba(0,0,0,1) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.22) 2.1px, rgba(255,255,255,0) 3.4px)',
          backgroundSize: '26px 26px',
          maskImage:
            'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,1) 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,1) 100%)',
        }}
      />

      <div className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-[#071a2a]/20 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <Link to="/#home" className="flex items-center gap-2">
              <img
                src={newDrumLogo}
                alt="ITONA"
                width={28}
                height={28}
                className="rounded-full border border-white/25 bg-white/10"
              />
              <span className="font-label-lg text-label-lg text-white tracking-wide">
                ITONA
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
              <a
                href="#capabilities"
                className="hover:text-white transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('capabilities')
                }}
              >
                Capabilities
              </a>
              <Link
                to="/contact-sales"
                className="hover:text-white transition-colors"
              >
                Pricing
              </Link>
              <a
                href="#ecosystem"
                className="hover:text-white transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('ecosystem')
                }}
              >
                Solutions
              </a>
            </nav>

            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg border border-white/15 bg-white/5 backdrop-blur hover:bg-white/10 transition-colors"
              aria-label="Open menu"
              onClick={() => setMobileNavOpen(true)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileNavOpen ? (
        <div className="fixed inset-0 z-[60]">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="absolute top-0 right-0 h-full w-[320px] max-w-[85vw] bg-[#071a2a]/95 backdrop-blur-xl border-l border-white/10 shadow-2xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={newDrumLogo}
                  alt="ITONA"
                  width={28}
                  height={28}
                  className="rounded-full border border-white/25 bg-white/10"
                />
                <span className="text-sm font-semibold text-white tracking-wide">
                  ITONA
                </span>
              </div>
              <button
                type="button"
                className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-white/15 bg-white/5 backdrop-blur hover:bg-white/10 transition-colors"
                aria-label="Close menu"
                onClick={() => setMobileNavOpen(false)}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="mt-8 space-y-2">
              <button
                type="button"
                className="w-full text-left px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => {
                  setMobileNavOpen(false)
                  scrollToSection('capabilities')
                }}
              >
                Capabilities
              </button>
              <Link
                to="/contact-sales"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => setMobileNavOpen(false)}
              >
                Pricing
              </Link>
              <button
                type="button"
                className="w-full text-left px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => {
                  setMobileNavOpen(false)
                  scrollToSection('ecosystem')
                }}
              >
                Solutions
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="relative z-10 px-6">
        <div className="max-w-7xl mx-auto pt-28 pb-14 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur px-3 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#60a5fa]" />
              <span className="text-xs font-medium text-white/80">
                Built for field operations
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-headline-xl text-headline-xl leading-tight text-white"
            >
              Empower Your Field Teams.{' '}
              <span className="text-[#6aa8ff]">Everywhere.</span> In Real Time.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="font-body-md text-body-md text-white/70 max-w-xl"
            >
              The modular CRM built for high-stakes remote operations. Manage
              personnel, logistics, and field evidence in one unified, real-time
              command center.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.55 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <Link
                to="/start-trial"
                className="bg-white text-[#071a2a] rounded-lg px-5 py-2.5 text-sm font-semibold hover:bg-white/95 transition-colors shadow-lg shadow-black/10"
              >
                Start Free Trial
              </Link>
              <Link
                to="/watch-demo"
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold border border-white/25 text-white/90 hover:text-white hover:border-white/40 hover:bg-white/5 transition-colors"
              >
                Watch 2-min Demo
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative"
          >
            <div
              className="relative rounded-2xl border border-white/25 p-2 shadow-2xl"
              style={{
                backgroundImage:
                  "radial-gradient(900px 520px at 22% 20%, rgba(110, 235, 255, 0.28), rgba(110, 235, 255, 0) 60%), radial-gradient(820px 520px at 82% 26%, rgba(0, 140, 255, 0.22), rgba(0, 140, 255, 0) 58%), linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
              }}
            >
              <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
                <video
                  src={itonaVideo}
                  muted
                  playsInline
                  autoPlay
                  loop
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
                  <div className="mb-3 text-white/70 uppercase tracking-[0.45em] text-xs sm:text-sm font-semibold">
                    Field Operations
                  </div>
                  <div className="text-white text-5xl sm:text-6xl md:text-7xl font-bold tracking-widest mb-4">
                    ITONA
                  </div>
                  <div className="text-white/70 uppercase tracking-[0.35em] text-xs sm:text-sm font-semibold mb-2">
                    Modular Crm
                  </div>
                  <div className="text-white/60 uppercase tracking-[0.25em] text-[11px] sm:text-xs font-semibold mt-2">
                    HR &amp; Employee Mgmt
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function makeAbbr(label: string) {
  const cleaned = label
    .replace(/&/g, ' ')
    .replace(/\(.*?\)/g, ' ')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .trim()

  const parts = cleaned.split(/\s+/).filter(Boolean)
  const abbr = parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')

  return abbr || label.slice(0, 2).toUpperCase()
}

type ModuleIconKind =
  | 'course'
  | 'assessment'
  | 'credentialing'
  | 'forum'
  | 'analytics'
  | 'attendance'
  | 'planner'
  | 'inventory'
  | 'issue'
  | 'evidence'
  | 'recruitment'
  | 'employee'
  | 'leave'
  | 'pip'
  | 'payroll'
  | 'forms'
  | 'acronym'

export function iconKindForLabel(label: string): ModuleIconKind {
  const map: Record<string, ModuleIconKind> = {
    'Course Builder': 'course',
    'Assessment Engine': 'assessment',
    Credentialing: 'credentialing',
    'Discussion Forum': 'forum',
    'Analytics & Reporting': 'analytics',
    'Attendance & Location': 'attendance',
    'Activity Planner': 'planner',
    'SIM Inventory': 'inventory',
    'Issue Escalation': 'issue',
    'Field Evidence': 'evidence',
    Recruitment: 'recruitment',
    'Employee Master Data': 'employee',
    'Leave Management': 'leave',
    'Performance (PIP)': 'pip',
    Payroll: 'payroll',
    'Dynamic Forms & Approvals': 'forms',
  }

  return map[label] ?? 'acronym'
}

export function GlassModuleIconComposition({
  label,
  kind,
}: {
  label: string
  kind: ModuleIconKind
}) {
  const frame = useCurrentFrame()
  const t = interpolate(frame % 120, [0, 119], [0, 1])
  const floatY = Math.sin(t * Math.PI * 2) * 1.2
  const floatX = Math.sin((t + 0.25) * Math.PI * 2) * 0.9

  return (
    <AbsoluteFill style={{ borderRadius: 16, overflow: 'hidden' }}>
      <svg
        viewBox="0 0 64 64"
        width={64}
        height={64}
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          <linearGradient id="bgA" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#0A2B42" />
            <stop offset="1" stopColor="#071A2A" />
          </linearGradient>
          <radialGradient id="bgGlow" cx="30%" cy="22%" r="70%">
            <stop offset="0" stopColor="rgba(110,235,255,0.42)" />
            <stop offset="1" stopColor="rgba(110,235,255,0)" />
          </radialGradient>
          <radialGradient id="bgGlow2" cx="82%" cy="78%" r="70%">
            <stop offset="0" stopColor="rgba(0,140,255,0.30)" />
            <stop offset="1" stopColor="rgba(0,140,255,0)" />
          </radialGradient>
          <linearGradient id="glassStroke" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="1" stopColor="rgba(255,255,255,0.12)" />
          </linearGradient>
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="4"
              floodColor="rgba(0,0,0,0.35)"
            />
          </filter>
          <filter id="innerGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="neon" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.8" result="b" />
            <feColorMatrix
              in="b"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="g"
            />
            <feMerge>
              <feMergeNode in="g" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
          <radialGradient id="gemGreen" cx="30%" cy="30%" r="75%">
            <stop offset="0" stopColor="rgba(120,255,195,0.95)" />
            <stop offset="0.55" stopColor="rgba(34,197,94,0.85)" />
            <stop offset="1" stopColor="rgba(5,80,60,0.55)" />
          </radialGradient>
          <linearGradient id="gold" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(255,232,154,0.95)" />
            <stop offset="0.45" stopColor="rgba(255,195,64,0.9)" />
            <stop offset="1" stopColor="rgba(255,115,0,0.8)" />
          </linearGradient>
          <linearGradient id="teal" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(110,235,255,0.85)" />
            <stop offset="1" stopColor="rgba(20,184,166,0.75)" />
          </linearGradient>
          <linearGradient id="purple" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(192,132,252,0.90)" />
            <stop offset="1" stopColor="rgba(124,58,237,0.75)" />
          </linearGradient>
          <linearGradient id="redGlass" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(255,140,140,0.95)" />
            <stop offset="1" stopColor="rgba(248,113,113,0.70)" />
          </linearGradient>
          <linearGradient id="blueGlass" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(96,165,250,0.95)" />
            <stop offset="1" stopColor="rgba(0,80,203,0.75)" />
          </linearGradient>
          <linearGradient id="greenGlass" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(167,243,208,0.95)" />
            <stop offset="1" stopColor="rgba(34,197,94,0.72)" />
          </linearGradient>
          <linearGradient id="iridescent" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(34,211,238,0.80)" />
            <stop offset="0.35" stopColor="rgba(167,139,250,0.80)" />
            <stop offset="0.7" stopColor="rgba(251,113,133,0.78)" />
            <stop offset="1" stopColor="rgba(110,231,183,0.75)" />
          </linearGradient>
          <radialGradient id="redCore" cx="50%" cy="45%" r="60%">
            <stop offset="0" stopColor="rgba(255,120,120,0.95)" />
            <stop offset="0.55" stopColor="rgba(248,113,113,0.62)" />
            <stop offset="1" stopColor="rgba(248,113,113,0.18)" />
          </radialGradient>
          <linearGradient id="metal" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="rgba(255,255,255,0.92)" />
            <stop offset="0.35" stopColor="rgba(180,200,220,0.85)" />
            <stop offset="0.7" stopColor="rgba(255,255,255,0.80)" />
            <stop offset="1" stopColor="rgba(150,175,205,0.78)" />
          </linearGradient>
          <linearGradient id="wood" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="rgba(180,120,60,0.92)" />
            <stop offset="0.55" stopColor="rgba(222,160,92,0.92)" />
            <stop offset="1" stopColor="rgba(140,88,42,0.92)" />
          </linearGradient>
          <linearGradient id="fadeToClear" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="rgba(255,255,255,0.70)" />
            <stop offset="1" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <linearGradient id="laserRed" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="rgba(255,120,120,0.25)" />
            <stop offset="0.45" stopColor="rgba(248,113,113,0.95)" />
            <stop offset="1" stopColor="rgba(255,120,120,0.25)" />
          </linearGradient>
        </defs>
        <g transform={`translate(${floatX.toFixed(2)} ${floatY.toFixed(2)})`}>
          {kind === 'course' ? (
            <g filter="url(#softShadow)">
              <rect
                x="18"
                y="16"
                width="28"
                height="32"
                rx="8"
                fill="#7C3AED"
              />
              <rect
                x="20"
                y="18"
                width="6"
                height="28"
                rx="3"
                fill="#A78BFA"
              />
              <path
                d="M27 20h16M27 25h14M27 30h12M27 35h15"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <rect
                x="35"
                y="16"
                width="6"
                height="9"
                rx="2.2"
                fill="#A78BFA"
              />
              <path
                d="M35 23l3 2.6 3-2.6"
                fill="#A78BFA"
              />
              <path
                d="M47.5 18.5l1.2 2.6 2.6 1.2-2.6 1.2-1.2 2.6-1.2-2.6-2.6-1.2 2.6-1.2 1.2-2.6z"
                fill="#94A3B8"
              />
            </g>
          ) : null}

          {kind === 'assessment' ? (
            <g filter="url(#softShadow)">
              <rect
                x="16"
                y="12"
                width="30"
                height="40"
                rx="8"
                fill="#E8F7EE"
                stroke="#22C55E"
                strokeWidth="1.4"
              />
              <rect
                x="22"
                y="10"
                width="18"
                height="8"
                rx="4"
                fill="#DCFCE7"
                stroke="#22C55E"
                strokeWidth="1"
              />
              <circle
                cx="44"
                cy="43"
                r="11"
                fill="#22C55E"
              />
              <circle
                cx="44"
                cy="43"
                r="11"
                fill="none"
                stroke="#16A34A"
                strokeWidth="1.2"
              />
              <path
                d="M44 33l5.5 4.8-2.1 7.2h-6.8l-2.1-7.2L44 33z"
                fill="#16A34A"
              />
              <path
                d="M39.5 43.2l3.1 3.4 6.5-7.1"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : null}

          {kind === 'credentialing' ? (
            <g filter="url(#softShadow)">
              <rect
                x="14"
                y="28"
                width="36"
                height="18"
                rx="9"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="1.3"
              />
              <circle
                cx="18"
                cy="37"
                r="7.2"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="1.1"
              />
              <circle
                cx="46"
                cy="37"
                r="7.2"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="1.1"
              />
              <path
                d="M17.5 33.5c2.6 1.5 3.8 4.1 3.6 7.1"
                fill="none"
                stroke="#2563EB"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              <path
                d="M46.5 33.5c-2.6 1.5-3.8 4.1-3.6 7.1"
                fill="none"
                stroke="#2563EB"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              <rect
                x="29"
                y="25.5"
                width="6"
                height="23"
                rx="3"
                fill="#F59E0B"
              />
              <path
                d="M26 34.5c3-3.2 9-3.2 12 0"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M32 35.5l-3.8 3.8 3.8-1.3 3.8 1.3-3.8-3.8z"
                fill="#F59E0B"
              />
            </g>
          ) : null}

          {kind === 'forum' ? (
            <g filter="url(#softShadow)">
              <path
                d="M14 22c0-4 3-7 7-7h17c4 0 7 3 7 7v8c0 4-3 7-7 7H28l-6 6v-6h-1c-4 0-7-3-7-7v-8z"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="1.6"
              />
              <path
                d="M22 30h16"
                stroke="#2563EB"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M20 26h20"
                stroke="#2563EB"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M30 34c0-2.8 2.2-5 5-5h11c2.8 0 5 2.2 5 5v6c0 2.8-2.2 5-5 5h-6l-3.5 3.5V45H35c-2.8 0-5-2.2-5-5v-6z"
                fill="#EFF6FF"
                stroke="#2563EB"
                strokeWidth="1.4"
              />
              <path
                d="M16.5 23.5c6-4 15-4 22 0"
                fill="none"
                stroke="#2563EB"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {kind === 'analytics' ? (
            <g filter="url(#softShadow)">
              <rect
                x="15"
                y="33"
                width="10"
                height="20"
                rx="3.5"
                fill="#FFEDD5"
              />
              <rect
                x="16"
                y="34"
                width="8"
                height="18"
                rx="3"
                fill="#FDBA74"
                stroke="#F97316"
                strokeWidth="1.2"
              />
              <rect
                x="27"
                y="25"
                width="10"
                height="28"
                rx="3.5"
                fill="#FFEDD5"
              />
              <rect
                x="28"
                y="26"
                width="8"
                height="26"
                rx="3"
                fill="#FDBA74"
                stroke="#F97316"
                strokeWidth="1.2"
              />
              <rect
                x="39"
                y="17"
                width="10"
                height="36"
                rx="3.5"
                fill="#FFEDD5"
              />
              <rect
                x="40"
                y="18"
                width="8"
                height="34"
                rx="3"
                fill="#FDBA74"
                stroke="#F97316"
                strokeWidth="1.2"
              />
              <path
                d="M16.5 36.5h7M28.5 28.5h7M40.5 20.5h7"
                stroke="#F97316"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M16 52h34"
                stroke="#CBD5E1"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {kind === 'attendance' ? (
            <g filter="url(#softShadow)">
              <path
                d="M32 14c8 0 14 6 14 14 0 9-7.5 14.8-14 22-6.5-7.2-14-13-14-22 0-8 6-14 14-14z"
                fill="#CCFBF1"
                stroke="#14B8A6"
                strokeWidth="1.2"
              />
              <circle
                cx="32"
                cy="28"
                r="8.5"
                fill="#FFFFFF"
                stroke="#14B8A6"
                strokeWidth="1.2"
              />
              <circle
                cx="32"
                cy="28"
                r="10.5"
                fill="none"
                stroke="#14B8A6"
                strokeWidth="1.6"
                strokeDasharray="2.5 3.3"
              />
              <circle
                cx="32"
                cy="28"
                r="6.5"
                fill="#E6FFFB"
              />
              <path
                d="M32 24v4.8l3.2 2.2"
                stroke="#0F766E"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : null}

          {kind === 'planner' ? (
            <g filter="url(#softShadow)">
              <rect
                x="16"
                y="16"
                width="32"
                height="36"
                rx="8"
                fill="#FFEDD5"
                stroke="#F97316"
                strokeWidth="1.3"
              />
              <rect
                x="16"
                y="16"
                width="32"
                height="9"
                rx="8"
                fill="#FED7AA"
              />
              <path
                d="M22 27h20M22 33h20M22 39h14"
                stroke="#F97316"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <g
                transform={`translate(${(Math.sin(t * Math.PI * 2) * 1.2).toFixed(2)} ${(
                  Math.cos(t * Math.PI * 2) * 0.8
                ).toFixed(2)})`}
              >
                <rect
                  x="42"
                  y="30"
                  width="14"
                  height="5"
                  rx="2.5"
                  fill="#B45309"
                  stroke="#92400E"
                  strokeWidth="0.8"
                />
                <rect
                  x="53.5"
                  y="30"
                  width="2.8"
                  height="5"
                  rx="1.4"
                  fill="#94A3B8"
                />
                <path
                  d="M42 30.6l-4.2-2.2 0.9 4.8 3.3 1.8z"
                  fill="#334155"
                />
                <path
                  d="M44.2 31.2h8.6"
                  stroke="#FDE68A"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </g>
            </g>
          ) : null}

          {kind === 'inventory' ? (
            <g filter="url(#softShadow)">
              <path
                d="M32 14l18 10v20L32 54 14 44V24l18-10z"
                fill="#7C3AED"
                stroke="#6D28D9"
                strokeWidth="1.2"
              />
              <path
                d="M32 14v20l18-10"
                fill="#A78BFA"
                stroke="#6D28D9"
                strokeWidth="1"
              />
              <path
                d="M32 34L14 24"
                stroke="#6D28D9"
                strokeWidth="1"
              />
              <path
                d="M32 34v20"
                stroke="#6D28D9"
                strokeWidth="1"
              />
              <path
                d="M22 27l20 11M22 33l20 11M22 39l20 11"
                stroke="#A78BFA"
                strokeWidth="1.1"
              />
              <path
                d="M32 20l10 5.6v12.4L32 44l-10-6V25.6L32 20z"
                fill="#A78BFA"
                stroke="#6D28D9"
                strokeWidth="1"
              />
            </g>
          ) : null}

          {kind === 'issue' ? (
            <g filter="url(#softShadow)">
              <path
                d="M32 14l20 36H12l20-36z"
                fill="#FEE2E2"
                stroke="#EF4444"
                strokeWidth="1.2"
              />
              <path
                d="M32 17l15.5 28H16.5L32 17z"
                fill="#FCA5A5"
              />
              <path
                d="M32 26v11"
                stroke="#EF4444"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle
                cx="32"
                cy="42"
                r="1.7"
                fill="#EF4444"
              />
            </g>
          ) : null}

          {kind === 'evidence' ? (
            <g filter="url(#softShadow)">
              <rect
                x="14"
                y="22"
                width="36"
                height="28"
                rx="10"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="1.2"
              />
              <rect
                x="20"
                y="18"
                width="10"
                height="6"
                rx="3"
                fill="#BFDBFE"
                stroke="#2563EB"
                strokeWidth="1"
              />
              <circle
                cx="34"
                cy="36"
                r="9.5"
                fill="#FFFFFF"
                stroke="#2563EB"
                strokeWidth="1.2"
              />
              <path
                d="M34 26.5l6.2 2.8 2.8 6.7-2.8 6.7-6.2 2.8-6.2-2.8-2.8-6.7 2.8-6.7 6.2-2.8z"
                fill="#BFDBFE"
              />
              <circle cx="34" cy="36" r="5.8" fill="#BFDBFE" />
              <circle
                cx="34"
                cy="36"
                r="4.2"
                fill="#2563EB"
              />
              <circle cx="34" cy="36" r="1.9" fill="#FFFFFF" />
            </g>
          ) : null}

          {kind === 'recruitment' ? (
            <g filter="url(#softShadow)">
              <circle
                cx="28"
                cy="28"
                r="12"
                fill="#EDE9FE"
                stroke="#7C3AED"
                strokeWidth="1.6"
              />
              <circle
                cx="28"
                cy="28"
                r="9.5"
                fill="#FFFFFF"
                stroke="#7C3AED"
                strokeWidth="1"
              />
              <path
                d="M36 36l10 10"
                stroke="#7C3AED"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M40.5 40.5l3 3"
                stroke="#7C3AED"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M28 27c3 0 5 2.2 5 4.8 0 2.6-2 4.8-5 4.8s-5-2.2-5-4.8c0-2.6 2-4.8 5-4.8z"
                fill="#7C3AED"
              />
              <path
                d="M22 40c2-3 10-3 12 0"
                stroke="#7C3AED"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle cx="28" cy="24.6" r="1.4" fill="#FFFFFF" />
            </g>
          ) : null}

          {kind === 'employee' ? (
            <g filter="url(#softShadow)">
              <rect
                x="14"
                y="18"
                width="36"
                height="28"
                rx="10"
                fill="#DCFCE7"
                stroke="#22C55E"
                strokeWidth="1.4"
              />
              <rect
                x="14"
                y="18"
                width="36"
                height="28"
                rx="10"
                fill="#DCFCE7"
              />
              <rect
                x="18"
                y="22"
                width="12"
                height="12"
                rx="6"
                fill="#FFFFFF"
                stroke="#22C55E"
                strokeWidth="1"
              />
              <path
                d="M34 24h12M34 30h10M18 38h28"
                stroke="#16A34A"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M18 41h26M18 44h22"
                stroke="#16A34A"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              <path
                d="M17.5 21.5c10-3 22-3 31 0"
                fill="none"
                stroke="#22C55E"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {kind === 'leave' ? (
            <g filter="url(#softShadow)">
              <rect
                x="16"
                y="16"
                width="32"
                height="36"
                rx="8"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="1.3"
              />
              <rect
                x="16"
                y="16"
                width="32"
                height="9"
                rx="8"
                fill="#BFDBFE"
              />
              <path
                d="M24 33l16 16M40 33L24 49"
                stroke="#2563EB"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {kind === 'pip' ? (
            <g filter="url(#softShadow)">
              <rect
                x="16"
                y="22"
                width="32"
                height="20"
                rx="8"
                fill="#CCFBF1"
                stroke="#14B8A6"
                strokeWidth="1.3"
              />
              <rect
                x="20"
                y="26"
                width="24"
                height="12"
                rx="6"
                fill="#FFFFFF"
                stroke="#14B8A6"
                strokeWidth="1.1"
              />
              <circle cx="32" cy="32" r="4.6" fill="#14B8A6" />
              <path
                d="M28 32h8"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M47.5 20l1.1 2.4 2.4 1.1-2.4 1.1-1.1 2.4-1.1-2.4-2.4-1.1 2.4-1.1 1.1-2.4z"
                fill="#94A3B8"
              />
            </g>
          ) : null}

          {kind === 'payroll' ? (
            <g filter="url(#softShadow)">
              <rect
                x="16"
                y="22"
                width="30"
                height="18"
                rx="8"
                fill="#DCFCE7"
                stroke="#22C55E"
                strokeWidth="1.2"
              />
              <rect
                x="18"
                y="18"
                width="30"
                height="18"
                rx="8"
                fill="#BBF7D0"
              />
              <rect
                x="20"
                y="14"
                width="30"
                height="18"
                rx="8"
                fill="#86EFAC"
              />
              <circle
                cx="40"
                cy="31"
                r="7.5"
                fill="#F59E0B"
              />
              <path
                d="M35.8 29.2c2.2-2.6 6.7-2.6 8.9 0"
                fill="none"
                stroke="#B45309"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M40 27v8M37 29.2h6"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
          ) : null}

          {kind === 'forms' ? (
            <g filter="url(#softShadow)">
              <path
                d="M20 14h18l6 6v30c0 3-2.5 5.5-5.5 5.5H20c-3 0-5.5-2.5-5.5-5.5V19.5c0-3 2.5-5.5 5.5-5.5z"
                fill="#E2E8F0"
                stroke="#334155"
                strokeWidth="1.3"
              />
              <path
                d="M38 14v8h8"
                fill="#CBD5E1"
                stroke="#334155"
                strokeWidth="1"
              />
              <path
                d="M22 30h20M22 36h16M22 42h18"
                stroke="#334155"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle
                cx="44"
                cy="38"
                r="7.8"
                fill="#E2E8F0"
                stroke="#334155"
                strokeWidth="1.3"
              />
              <path
                d="M40.8 38.1l2.3 2.6 4.7-5.3"
                fill="none"
                stroke="#334155"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : null}

          {kind === 'acronym' ? (
            <g filter="url(#softShadow)">
              <rect
                x="14"
                y="14"
                width="36"
                height="36"
                rx="14"
                fill="#E2E8F0"
                stroke="#CBD5E1"
                strokeWidth="1.2"
              />
              <text
                x="32"
                y="38"
                textAnchor="middle"
                fontSize="22"
                fontWeight="800"
                fill="#334155"
                style={{
                  letterSpacing: '-0.02em',
                  fontFamily:
                    'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
                }}
              >
                {makeAbbr(label)}
              </text>
            </g>
          ) : null}
        </g>

      </svg>
    </AbsoluteFill>
  )
}

type DomainId = 'lms' | 'field' | 'hr'

type DomainModule = {
  module: string
  description: string
  hooks: string
  icon: string
}

type Domain = {
  id: DomainId
  label: string
  title: string
  summary: string
  icon: string
  modules: DomainModule[]
}

type IntegrationId = 'lms-hr' | 'field-hr' | 'field-lms' | 'tenant-role-sync' | 'analytics-lake'

type Integration = {
  id: IntegrationId
  label: string
  description: string
  example: string
}

const DOMAINS: Domain[] = [
  {
    id: 'lms',
    label: 'LMS',
    title: 'Learning Management System (LMS)',
    summary: 'Courses, assessment, credentials, and learner engagement.',
    icon: 'school',
    modules: [
      {
        module: 'Course Builder',
        description: 'Create courses, modules, lessons, quizzes.',
        hooks:
          'Plugin system for new content types (SCORM, interactive video, code challenge).',
        icon: 'edit_document',
      },
      {
        module: 'Assessment Engine',
        description: 'Quizzes with questions, attempts, scoring.',
        hooks:
          'Custom question types (drag-drop, matching, AI-graded essay) via question type registry.',
        icon: 'quiz',
      },
      {
        module: 'Credentialing',
        description: 'Certificate generation and verification.',
        hooks:
          'Add badge issuing (Open Badges), blockchain verification, or integration with external credential wallets.',
        icon: 'workspace_premium',
      },
      {
        module: 'Discussion Forum',
        description: 'Q&A per course/lesson.',
        hooks:
          'Spam filtering, AI answer suggestions, integration with Slack/Discord.',
        icon: 'forum',
      },
      {
        module: 'Analytics & Reporting',
        description: 'Learner progress, completion rates, quiz stats.',
        hooks:
          'Export connectors to BI tools (Metabase, Supabase charts) or custom report builder.',
        icon: 'analytics',
      },
    ],
  },
  {
    id: 'field',
    label: 'Taskpulse',
    title: 'Field Operations (Taskpulse)',
    summary: 'Attendance, dispatch, inventory, issues, and evidence.',
    icon: 'hub',
    modules: [
      {
        module: 'Attendance & Location',
        description: 'Clock-in/out with GPS.',
        hooks: 'Support geofencing, offline sync, or biometric verification.',
        icon: 'location_on',
      },
      {
        module: 'Activity Planner',
        description: 'Plan vs actual execution.',
        hooks: 'Add route optimization, integration with Google Maps or OSRM.',
        icon: 'route',
      },
      {
        module: 'SIM Inventory',
        description: 'Stock-in/out, order requests, reorder AI.',
        hooks:
          'Plug alternative inventory algorithms (e.g., ML forecast via Edge Function).',
        icon: 'inventory_2',
      },
      {
        module: 'Issue Escalation',
        description: 'Ticket + chat resolution.',
        hooks:
          'SLA policies, auto-assignment rules, integration with external helpdesk (Zendesk).',
        icon: 'support_agent',
      },
      {
        module: 'Field Evidence',
        description: 'Photo + GPS + liveness.',
        hooks: 'Extend with document OCR, signature capture, or video evidence.',
        icon: 'photo_camera',
      },
    ],
  },
  {
    id: 'hr',
    label: 'HR',
    title: 'HR / Talent Operations',
    summary: 'Recruiting to payroll with configurable workflows.',
    icon: 'groups',
    modules: [
      {
        module: 'Recruitment',
        description: 'Job listings, candidate submissions.',
        hooks:
          'Add assessment tests, interview scheduling (Cal.com), or AI resume screening.',
        icon: 'person_search',
      },
      {
        module: 'Employee Master Data',
        description: 'employee_info with custom attributes.',
        hooks:
          'Dynamic schema (JSONB) or entity-attribute-value model for tenant-specific fields.',
        icon: 'badge',
      },
      {
        module: 'Leave Management',
        description: 'Requests + approval workflow.',
        hooks:
          'Configure leave types, accrual rules, calendar integrations (iCal, Google Calendar).',
        icon: 'event_available',
      },
      {
        module: 'Performance (PIP)',
        description: 'Plans, goals, check-ins.',
        hooks:
          'Add 360° reviews, OKR alignment, or integration with LMS for training plans.',
        icon: 'track_changes',
      },
      {
        module: 'Payroll',
        description: 'Grades, payslips.',
        hooks: 'Plug payroll providers (Gusto, ADP) for direct disbursement.',
        icon: 'payments',
      },
      {
        module: 'Dynamic Forms & Approvals',
        description: 'Form builder + approval tasks.',
        hooks:
          'Add e-signature (DocuSign), conditional logic, or webhook triggers on approval.',
        icon: 'fact_check',
      },
    ],
  },
]

const INTEGRATIONS: Integration[] = [
  {
    id: 'lms-hr',
    label: 'LMS ↔ HR',
    description: 'Assign courses based on HR events.',
    example:
      'New hire → auto-enroll in “Onboarding” course. PIP check-in → assign compliance training.',
  },
  {
    id: 'field-hr',
    label: 'Field Ops ↔ HR',
    description: 'Sync field agent performance with HR records.',
    example:
      'Low GAD scores → trigger PIP creation automatically. Attendance data → payroll adjustment.',
  },
  {
    id: 'field-lms',
    label: 'Field Ops ↔ LMS',
    description: 'Just-in-time learning for field issues.',
    example:
      'Issue type “product knowledge gap” → push relevant micro-lesson to agent’s mobile app.',
  },
  {
    id: 'tenant-role-sync',
    label: 'Tenant & Role Sync',
    description: 'Propagate company/role changes across modules.',
    example:
      'New tenant created → provision separate LMS catalog and Field Ops inventory pool.',
  },
  {
    id: 'analytics-lake',
    label: 'Analytics Lake',
    description: 'Unified reporting across LMS, Field Ops, HR.',
    example:
      'Dashboard: “Cost per GAD per employee” linking payroll cost, field output, and training completion.',
  },
]

function App() {
  const [selectedDomainId, setSelectedDomainId] = useState<DomainId>('lms')
  const [selectedModuleIndex, setSelectedModuleIndex] = useState(0)
  const [selectedIntegrationId, setSelectedIntegrationId] =
    useState<IntegrationId>('lms-hr')
  const [selectedEcosystemModules, setSelectedEcosystemModules] = useState<
    string[]
  >([])
  const location = useLocation()

  function toggleEcosystemModule(label: string) {
    setSelectedEcosystemModules((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label],
    )
  }

  useEffect(() => {
    if (location.pathname !== '/') return

    if (!location.hash) return

    const id = location.hash.replace('#', '')
    const el = document.getElementById(id)
    if (!el) return

    el.scrollIntoView({ behavior: 'smooth' })
  }, [location.hash, location.pathname])

  const selectedDomain =
    DOMAINS.find((d) => d.id === selectedDomainId) ?? DOMAINS[0]
  const selectedModule =
    selectedDomain.modules[selectedModuleIndex] ?? selectedDomain.modules[0]
  const selectedIntegration =
    INTEGRATIONS.find((i) => i.id === selectedIntegrationId) ?? INTEGRATIONS[0]
  const ecosystemPurchaseHref = `/contact-sales?intent=purchase&modules=${encodeURIComponent(
    selectedEcosystemModules.join(','),
  )}`

  return (
    <>
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <ItonaHeroSection />

        <section
          className="px-margin py-xl bg-white scroll-mt-24 border-t border-outline-variant"
          id="capabilities"
        >
          <div className="max-w-7xl mx-auto text-center mb-xl">
            <span className="font-label-md text-label-md text-secondary uppercase tracking-widest">
              Capabilities
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-base">
              Engineered for Complexity
            </h2>
          </div>
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            <div className="p-lg border border-outline-variant rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-surface-container-lowest border border-outline-variant rounded-lg flex items-center justify-center mb-md">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  location_on
                </span>
              </div>
              <h3 className="font-label-lg text-label-lg text-on-surface font-semibold mb-sm">
                Field Customer Resources Management
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Access customer records, history, and service preferences from
                anywhere—completely offline.
              </p>
            </div>

            <div className="p-lg border border-outline-variant rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-surface-container-lowest border border-outline-variant rounded-lg flex items-center justify-center mb-md">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_box
                </span>
              </div>
              <h3 className="font-label-lg text-label-lg text-on-surface font-semibold mb-sm">
                Remote Sync
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Auto-sync ensures your data is never lost, uploading field
                updates instantly when signal returns.
              </p>
            </div>

            <div className="p-lg border border-outline-variant rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-surface-container-lowest border border-outline-variant rounded-lg flex items-center justify-center mb-md">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  grid_view
                </span>
              </div>
              <h3 className="font-label-lg text-label-lg text-on-surface font-semibold mb-sm">
                Operations Hub
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                A unified command center for scheduling, fleet tracking, and
                real-time project management.
              </p>
            </div>

            <div className="p-lg border border-outline-variant rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-surface-container-lowest border border-outline-variant rounded-lg flex items-center justify-center mb-md">
                <span
                  className="material-symbols-outlined text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  show_chart
                </span>
              </div>
              <h3 className="font-label-lg text-label-lg text-on-surface font-semibold mb-sm">
                Insights
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Drill down into performance metrics with intelligent analytics
                and automated reporting.
              </p>
            </div>
          </div>
        </section>

        <section className="px-margin py-xl bg-surface-container-low border-t border-outline-variant" id="dispatch">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-xl items-center">
            <div className="lg:w-1/2 space-y-md">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Live Field Dispatch
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Optimize your mobile fleet with intelligence that adapts to
                real-world variables in real-time.
              </p>
              <ul className="space-y-md pt-base">
                <li className="flex items-start gap-md">
                  <span className="material-symbols-outlined text-secondary mt-1">
                    check_circle
                  </span>
                  <div>
                    <p className="font-label-md text-label-md text-on-surface">
                      Multi-point Optimization
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Calculate the most efficient routes across hundreds of
                      jobs simultaneously.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-md">
                  <span className="material-symbols-outlined text-secondary mt-1">
                    check_circle
                  </span>
                  <div>
                    <p className="font-label-md text-label-md text-on-surface">
                      Real-time GPS Tracking
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Monitor every vehicle and asset with sub-meter accuracy
                      and live traffic overlays.
                    </p>
                  </div>
                </li>
              </ul>
              <button className="mt-md px-lg py-sm text-secondary font-label-md text-label-md flex items-center gap-xs hover:gap-sm transition-all">
                Explore Dispatch Module{' '}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-[#111827] rounded-xl border border-outline-variant shadow-lg overflow-hidden h-[400px] relative">
                <div className="absolute inset-0 opacity-80">
                  <svg viewBox="0 0 600 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <defs>
                      <linearGradient id="bgCity" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0b1220" />
                        <stop offset="100%" stopColor="#111827" />
                      </linearGradient>
                      <linearGradient id="gridLine" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                        <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <rect width="600" height="400" fill="url(#bgCity)" />
                    {Array.from({ length: 22 }).map((_, i) => (
                      <line key={`h${i}`} x1="0" x2="600" y1={i * 18 + 10} y2={i * 18 + 10} stroke="#1f2937" strokeWidth="1" />
                    ))}
                    {Array.from({ length: 32 }).map((_, i) => (
                      <line key={`v${i}`} y1="0" y2="400" x1={i * 19 + 8} x2={i * 19 + 8} stroke="#1f2937" strokeWidth="1" />
                    ))}
                    <path d="M80 300 C 160 220, 210 260, 260 180 S 410 80, 520 130" fill="none" stroke="url(#gridLine)" strokeWidth="2.5" />
                    <path d="M90 330 C 180 280, 240 320, 320 250 S 470 140, 540 190" fill="none" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.5" />
                    <path d="M280 340 C 340 300, 400 340, 470 290" fill="none" stroke="#60a5fa" strokeOpacity="0.5" strokeWidth="1.5" />
                    {[
                      [110, 305, '#22c55e'], [145, 285, '#22c55e'], [185, 260, '#22c55e'],
                      [230, 205, '#22c55e'], [275, 180, '#22c55e'], [305, 240, '#22c55e'],
                      [350, 215, '#22c55e'], [390, 150, '#22c55e'], [420, 115, '#22c55e'],
                      [450, 300, '#22c55e'], [490, 130, '#22c55e'], [510, 270, '#22c55e'],
                    ].map(([x, y, color], idx) => (
                      <g key={`node${idx}`}>
                        <circle cx={x as number} cy={y as number} r="5" fill={color as string} />
                        <circle cx={x as number} cy={y as number} r="10" fill={color as string} fillOpacity="0.18" />
                      </g>
                    ))}
                    {[
                      [260, 180, '#ef4444'], [520, 130, '#ef4444'], [470, 290, '#ef4444'],
                    ].map(([x, y, color], idx) => (
                      <g key={`alert${idx}`}>
                        <circle cx={x as number} cy={y as number} r="4.5" fill={color as string} />
                        <circle cx={x as number} cy={y as number} r="12" fill={color as string} fillOpacity="0.18" />
                      </g>
                    ))}
                  </svg>
                </div>
                <div className="absolute top-md left-md bg-white/90 backdrop-blur p-sm rounded border border-outline-variant flex flex-col gap-xs">
                  <div className="flex items-center gap-xs">
                    <div className="w-3 h-3 rounded-full bg-secondary"></div>
                    <span className="font-label-sm text-label-sm">
                      Active Members (12)
                    </span>
                  </div>
                  <div className="flex items-center gap-xs">
                    <div className="w-3 h-3 rounded-full bg-error"></div>
                    <span className="font-label-sm text-label-sm">
                      Critical Alerts (3)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="relative px-margin py-xl scroll-mt-24 border-t border-white/10 overflow-hidden"
          id="ecosystem"
          style={{
            backgroundImage:
              'linear-gradient(135deg, #041428 0%, #071a2a 28%, #0b1a4a 55%, #4c1d95 100%)',
          }}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  'radial-gradient(900px 520px at 20% 18%, rgba(110,235,255,0.22), rgba(110,235,255,0) 60%), radial-gradient(820px 520px at 82% 26%, rgba(167,139,250,0.22), rgba(167,139,250,0) 58%), radial-gradient(720px 520px at 65% 85%, rgba(236,72,153,0.16), rgba(236,72,153,0) 62%)',
              }}
            />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
          </div>

          <div className="relative z-10">
            <div className="max-w-7xl mx-auto text-center mb-xl">
              <h2 className="font-headline-lg text-headline-lg text-white">
                Extensible Module Ecosystem
              </h2>
              <p className="font-body-md text-body-md text-white/70 mt-sm">
                Pick what you need. Scale as you grow.
              </p>
              <div className="mt-md flex items-center justify-center">
                <Link
                  to={ecosystemPurchaseHref}
                  className={[
                    'inline-flex items-center gap-sm px-lg py-sm rounded-full font-label-md text-label-md bg-[#FBBF24] text-[#111827] shadow-sm hover:shadow-md transition-shadow',
                    selectedEcosystemModules.length === 0
                      ? 'opacity-100'
                      : 'opacity-100',
                  ].join(' ')}
                  aria-disabled={false}
                >
                  <span className="material-symbols-outlined text-[18px]">
                    shopping_cart
                  </span>
                  Intent to purchase • {selectedEcosystemModules.length} selected
                </Link>
              </div>
            </div>

            <div className="max-w-5xl mx-auto">
              <div className="bg-white/10 border border-white/15 backdrop-blur-xl rounded-2xl p-lg shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                <div className="flex items-start justify-between gap-md">
                  <div>
                    <h3 className="font-headline-md text-headline-md text-white mt-xs">
                      Learning Management System
                    </h3>
                  </div>
                  <span className="material-symbols-outlined text-white/80">
                    school
                  </span>
                </div>

                <div className="mt-sm grid grid-cols-2 sm:grid-cols-5 gap-sm">
                  {[
                    {
                      label: 'Course Builder',
                      icon: 'menu_book',
                      tone: 'text-[#7c3aed]',
                    },
                    {
                      label: 'Assessment Engine',
                      icon: 'assignment_turned_in',
                      tone: 'text-[#22c55e]',
                    },
                    { label: 'Credentialing', icon: 'verified', tone: 'text-[#3b82f6]' },
                    { label: 'Discussion Forum', icon: 'forum', tone: 'text-[#f97316]' },
                    { label: 'Analytics & Reporting', icon: 'bar_chart', tone: 'text-[#8b5cf6]' },
                  ].map(({ label, icon, tone }) => {
                    const isSelected = selectedEcosystemModules.includes(label)

                    return (
                      <button
                        key={label}
                        type="button"
                        className="rounded-xl bg-transparent px-md py-md hover:bg-white/5 transition-colors text-center"
                        aria-label={label}
                        aria-pressed={isSelected}
                        onClick={() => toggleEcosystemModule(label)}
                      >
                        <div className="flex flex-col items-center gap-xs">
                          <div
                            className={[
                              'relative h-[78px] w-[78px] rounded-2xl bg-white shadow-[0_10px_24px_rgba(0,0,0,0.25)] flex items-center justify-center transition-colors',
                              isSelected
                                ? 'ring-2 ring-[#FBBF24]'
                                : 'border border-white/10',
                            ].join(' ')}
                          >
                            <span
                              className={['material-symbols-outlined text-[34px]', tone].join(' ')}
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              {icon}
                            </span>
                            <div
                              className={[
                                'absolute -top-2 -right-2 h-6 w-6 rounded-md border shadow-[0_10px_20px_rgba(0,0,0,0.25)] flex items-center justify-center transition-colors',
                                isSelected
                                  ? 'bg-[#FBBF24] text-[#111827] border-[#FBBF24]/60'
                                  : 'bg-[#071a2a]/75 text-white/70 border-white/15',
                              ].join(' ')}
                              aria-hidden="true"
                            >
                              <span
                                className={[
                                  'material-symbols-outlined text-[16px] transition-opacity',
                                  isSelected ? 'opacity-100' : 'opacity-0',
                                ].join(' ')}
                              >
                                check
                              </span>
                            </div>
                          </div>
                        </div>
                        <p className="font-label-sm text-label-sm text-white/90 mt-sm leading-snug">
                          {label}
                        </p>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-lg pt-lg border-t border-white/10">
                  <div className="flex items-start justify-between gap-md">
                    <div>
                      <h3 className="font-headline-md text-headline-md text-white mt-xs">
                        Field Operations
                      </h3>
                    </div>
                    <span className="material-symbols-outlined text-white/80">
                      hub
                    </span>
                  </div>

                  <div className="mt-sm grid grid-cols-2 sm:grid-cols-5 gap-sm">
                    {[
                      {
                        label: 'Attendance & Location',
                        icon: 'location_on',
                        tone: 'text-[#22c55e]',
                      },
                      { label: 'Activity Planner', icon: 'event_note', tone: 'text-[#f97316]' },
                      { label: 'SIM Inventory', icon: 'inventory_2', tone: 'text-[#a855f7]' },
                      { label: 'Issue Escalation', icon: 'report_problem', tone: 'text-[#f87171]' },
                      { label: 'Field Evidence', icon: 'folder', tone: 'text-[#3b82f6]' },
                    ].map(({ label, icon, tone }) => {
                      const isSelected = selectedEcosystemModules.includes(label)

                      return (
                        <button
                          key={label}
                          type="button"
                          className="rounded-xl bg-transparent px-md py-md hover:bg-white/5 transition-colors text-center"
                          aria-label={label}
                          aria-pressed={isSelected}
                          onClick={() => toggleEcosystemModule(label)}
                        >
                          <div className="flex flex-col items-center gap-xs">
                            <div
                              className={[
                                'relative h-[78px] w-[78px] rounded-2xl bg-white shadow-[0_10px_24px_rgba(0,0,0,0.25)] flex items-center justify-center transition-colors',
                                isSelected
                                  ? 'ring-2 ring-[#FBBF24]'
                                  : 'border border-white/10',
                              ].join(' ')}
                            >
                              <span
                                className={['material-symbols-outlined text-[34px]', tone].join(' ')}
                                style={{ fontVariationSettings: "'FILL' 1" }}
                              >
                                {icon}
                              </span>
                              <div
                                className={[
                                  'absolute -top-2 -right-2 h-6 w-6 rounded-md border shadow-[0_10px_20px_rgba(0,0,0,0.25)] flex items-center justify-center transition-colors',
                                  isSelected
                                    ? 'bg-[#FBBF24] text-[#111827] border-[#FBBF24]/60'
                                    : 'bg-[#071a2a]/75 text-white/70 border-white/15',
                                ].join(' ')}
                                aria-hidden="true"
                              >
                                <span
                                  className={[
                                    'material-symbols-outlined text-[16px] transition-opacity',
                                    isSelected ? 'opacity-100' : 'opacity-0',
                                  ].join(' ')}
                                >
                                  check
                                </span>
                              </div>
                            </div>
                          </div>
                          <p className="font-label-sm text-label-sm text-white/90 mt-sm leading-snug">
                            {label}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-lg pt-lg border-t border-white/10">
                  <div className="flex items-start justify-between gap-md">
                    <div>
                      <h3 className="font-headline-md text-headline-md text-white mt-xs">
                        HR / Talent Operations
                      </h3>
                    </div>
                    <span className="material-symbols-outlined text-white/80">
                      groups
                    </span>
                  </div>

                  <div className="mt-sm grid grid-cols-2 sm:grid-cols-6 gap-sm">
                    {[
                      { label: 'Recruitment', icon: 'person_search', tone: 'text-[#a855f7]' },
                      { label: 'Employee Master Data', icon: 'badge', tone: 'text-[#22c55e]' },
                      { label: 'Leave Management', icon: 'beach_access', tone: 'text-[#3b82f6]' },
                      { label: 'Performance (PIP)', icon: 'monitoring', tone: 'text-[#f97316]' },
                      { label: 'Payroll', icon: 'payments', tone: 'text-[#14b8a6]' },
                      { label: 'Dynamic Forms & Approvals', icon: 'description', tone: 'text-[#8b5cf6]' },
                    ].map(({ label, icon, tone }) => {
                      const isSelected = selectedEcosystemModules.includes(label)

                      return (
                        <button
                          key={label}
                          type="button"
                          className="rounded-xl bg-transparent px-md py-md hover:bg-white/5 transition-colors text-center"
                          aria-label={label}
                          aria-pressed={isSelected}
                          onClick={() => toggleEcosystemModule(label)}
                        >
                          <div className="flex flex-col items-center gap-xs">
                            <div
                              className={[
                                'relative h-[78px] w-[78px] rounded-2xl bg-white shadow-[0_10px_24px_rgba(0,0,0,0.25)] flex items-center justify-center transition-colors',
                                isSelected
                                  ? 'ring-2 ring-[#FBBF24]'
                                  : 'border border-white/10',
                              ].join(' ')}
                            >
                              <span
                                className={['material-symbols-outlined text-[34px]', tone].join(' ')}
                                style={{ fontVariationSettings: "'FILL' 1" }}
                              >
                                {icon}
                              </span>
                              <div
                                className={[
                                  'absolute -top-2 -right-2 h-6 w-6 rounded-md border shadow-[0_10px_20px_rgba(0,0,0,0.25)] flex items-center justify-center transition-colors',
                                  isSelected
                                    ? 'bg-[#FBBF24] text-[#111827] border-[#FBBF24]/60'
                                    : 'bg-[#071a2a]/75 text-white/70 border-white/15',
                                ].join(' ')}
                                aria-hidden="true"
                              >
                                <span
                                  className={[
                                    'material-symbols-outlined text-[16px] transition-opacity',
                                    isSelected ? 'opacity-100' : 'opacity-0',
                                  ].join(' ')}
                                >
                                  check
                                </span>
                              </div>
                            </div>
                          </div>
                          <p className="font-label-sm text-label-sm text-white/90 mt-sm leading-snug">
                            {label}
                          </p>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-margin py-xl bg-surface-container-low border-t border-outline-variant" id="sectors">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-lg">
              <span className="font-label-md text-label-md text-secondary uppercase tracking-widest">
                Solutions
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-base">
                Built for Your Sector
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
              {[
                {
                  label: 'Infrastructure',
                  image:
                    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=70',
                },
                {
                  label: 'Logistics',
                  image:
                    'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=70',
                },
                {
                  label: 'Utilities',
                  image:
                    'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=70',
                },
                {
                  label: 'Service Providers',
                  image:
                    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=70',
                },
              ].map(({ label, image }) => (
                <div
                  key={label}
                  className="group relative rounded-xl overflow-hidden border border-outline-variant bg-white shadow-sm"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={image}
                      alt={label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-md flex items-end justify-between gap-md">
                    <p className="font-headline-md text-headline-md text-white">
                      {label}
                    </p>
                    <span className="material-symbols-outlined text-white/90">
                      arrow_forward
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-margin py-xl bg-white border-t border-outline-variant" id="domains">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-xl">
              <span className="font-label-md text-label-md text-secondary uppercase tracking-widest">
                Architecture
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-base">
                Extensible Modules per Product Domain
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-sm">
                Select a domain to explore its extensibility surface: registries,
                policies, and integration points.
              </p>
            </div>

            <div className="bg-white border border-outline-variant rounded-xl p-lg">
              <div className="relative">
                <div className="hidden md:block absolute left-0 right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="h-[2px] w-full bg-outline-variant"></div>
                </div>

                <div
                  className="grid grid-cols-1 md:grid-cols-3 gap-md"
                  role="tablist"
                  aria-label="Product domains"
                >
                  {DOMAINS.map((domain) => {
                    const isSelected = domain.id === selectedDomainId
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls={`domain-panel-${domain.id}`}
                        className={[
                          'relative flex items-center gap-md text-left w-full rounded-xl border px-lg py-md transition-all',
                          isSelected
                            ? 'border-secondary bg-secondary-fixed shadow-sm'
                            : 'border-outline-variant bg-surface-container-lowest hover:border-secondary',
                        ].join(' ')}
                        onClick={() => {
                          setSelectedDomainId(domain.id)
                          setSelectedModuleIndex(0)
                        }}
                      >
                        <div
                          className={[
                            'w-12 h-12 rounded-lg flex items-center justify-center border',
                            isSelected
                              ? 'bg-white border-outline-variant'
                              : 'bg-white border-outline-variant',
                          ].join(' ')}
                        >
                          <span className="material-symbols-outlined text-secondary">
                            {domain.icon}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-md">
                            <p className="font-label-md text-label-md text-on-surface">
                              {domain.label}
                            </p>
                            <span
                              className={[
                                'font-label-sm text-label-sm px-sm py-xs rounded-full border',
                                isSelected
                                  ? 'bg-white border-outline-variant text-on-surface-variant'
                                  : 'bg-surface-container border-outline-variant text-on-surface-variant',
                              ].join(' ')}
                            >
                              Extensible
                            </span>
                          </div>
                          <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs line-clamp-2">
                            {domain.summary}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
                <div className="lg:col-span-5">
                  <div
                    id={`domain-panel-${selectedDomain.id}`}
                    role="tabpanel"
                    aria-label={selectedDomain.title}
                  >
                    <div className="flex items-start justify-between gap-md">
                      <div>
                        <h3 className="font-headline-md text-headline-md text-on-surface">
                          {selectedDomain.title}
                        </h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
                          {selectedDomain.summary}
                        </p>
                      </div>
                      <div className="hidden sm:flex items-center gap-xs px-sm py-xs rounded-full border border-outline-variant bg-surface-container-lowest">
                        <span className="material-symbols-outlined text-secondary text-[18px]">
                          extension
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          {selectedDomain.modules.length} modules
                        </span>
                      </div>
                    </div>

                    <div className="mt-md grid grid-cols-1 gap-sm">
                      {selectedDomain.modules.map((m, idx) => {
                        const isSelected = idx === selectedModuleIndex
                        return (
                          <button
                            key={`${selectedDomain.id}-${m.module}`}
                            type="button"
                            className={[
                              'w-full text-left rounded-xl border p-md transition-all',
                              isSelected
                                ? 'border-secondary bg-secondary-fixed'
                                : 'border-outline-variant bg-white hover:border-secondary',
                            ].join(' ')}
                            onClick={() => setSelectedModuleIndex(idx)}
                          >
                            <div className="flex items-start gap-md">
                              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                                <span className="material-symbols-outlined text-secondary">
                                  {m.icon}
                                </span>
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="font-label-md text-label-md text-on-surface">
                                  {m.module}
                                </p>
                                <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs line-clamp-2">
                                  {m.description}
                                </p>
                              </div>
                              <span className="material-symbols-outlined text-on-surface-variant">
                                {isSelected ? 'radio_button_checked' : 'radio_button_unchecked'}
                              </span>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-xl border border-outline-variant bg-white overflow-hidden">
                    <div className="p-lg border-b border-outline-variant flex items-start justify-between gap-md">
                      <div className="min-w-0">
                        <p className="font-label-md text-label-md text-secondary uppercase tracking-widest">
                          Selected Module
                        </p>
                        <h4 className="font-headline-md text-headline-md text-on-surface mt-xs">
                          {selectedModule.module}
                        </h4>
                        <p className="font-body-md text-body-md text-on-surface-variant mt-sm">
                          {selectedModule.description}
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-secondary">
                          {selectedModule.icon}
                        </span>
                      </div>
                    </div>
                    <div className="p-lg">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                        <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-md">
                          <p className="font-label-md text-label-md text-on-surface">
                            Extension Hooks
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
                            {selectedModule.hooks}
                          </p>
                        </div>
                        <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-md">
                          <p className="font-label-md text-label-md text-on-surface">
                            Suggested Hook Shape
                          </p>
                          <div className="mt-xs space-y-xs">
                            <div className="flex items-center justify-between gap-md">
                              <span className="font-body-sm text-body-sm text-on-surface-variant">
                                Registry
                              </span>
                              <span className="font-label-sm text-label-sm px-sm py-xs rounded-full border border-outline-variant bg-white text-on-surface-variant">
                                type + handler
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-md">
                              <span className="font-body-sm text-body-sm text-on-surface-variant">
                                Policy
                              </span>
                              <span className="font-label-sm text-label-sm px-sm py-xs rounded-full border border-outline-variant bg-white text-on-surface-variant">
                                rules + SLA
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-md">
                              <span className="font-body-sm text-body-sm text-on-surface-variant">
                                Adapter
                              </span>
                              <span className="font-label-sm text-label-sm px-sm py-xs rounded-full border border-outline-variant bg-white text-on-surface-variant">
                                external API
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-md rounded-xl border border-outline-variant bg-white p-md">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sm">
                          <p className="font-label-md text-label-md text-on-surface">
                            Extensibility Goal
                          </p>
                          <span className="font-label-sm text-label-sm px-sm py-xs rounded-full border border-outline-variant bg-surface-container text-on-surface-variant w-fit">
                            additive, not invasive
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
                          Add new capability types and integrations without forking
                          core domain logic.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-outline-variant bg-white p-lg overflow-hidden">
                  <p className="font-label-md text-label-md text-secondary uppercase tracking-widest">
                    Ecosystem Glue
                  </p>
                  <h3 className="font-headline-md text-headline-md text-on-surface mt-xs">
                    Cross‑Domain Integration Modules
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-sm">
                    Select an integration to see what it connects and the trigger
                    pattern it enables.
                  </p>

                  <div className="mt-md relative border border-outline-variant rounded-xl p-md bg-surface-container-lowest">
                    <svg
                      className="absolute inset-0 w-full h-full"
                      viewBox="0 0 600 260"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <line
                        x1="140"
                        y1="120"
                        x2="300"
                        y2="60"
                        stroke="#c4c6cf"
                        strokeWidth="2"
                      />
                      <line
                        x1="140"
                        y1="120"
                        x2="300"
                        y2="180"
                        stroke="#c4c6cf"
                        strokeWidth="2"
                      />
                      <line
                        x1="460"
                        y1="120"
                        x2="300"
                        y2="60"
                        stroke="#c4c6cf"
                        strokeWidth="2"
                      />
                      <line
                        x1="460"
                        y1="120"
                        x2="300"
                        y2="180"
                        stroke="#c4c6cf"
                        strokeWidth="2"
                      />
                      <circle
                        cx="140"
                        cy="120"
                        r="42"
                        fill="#ffffff"
                        stroke="#006399"
                        strokeWidth="2"
                      />
                      <circle
                        cx="460"
                        cy="120"
                        r="42"
                        fill="#ffffff"
                        stroke="#006399"
                        strokeWidth="2"
                      />
                      <circle
                        cx="300"
                        cy="60"
                        r="42"
                        fill="#ffffff"
                        stroke="#006399"
                        strokeWidth="2"
                      />
                      <circle
                        cx="300"
                        cy="180"
                        r="42"
                        fill="#ffffff"
                        stroke="#006399"
                        strokeWidth="2"
                      />
                    </svg>

                    <div className="relative grid grid-cols-2 gap-md">
                      <div className="flex items-center justify-center h-[100px]">
                        <div className="w-[92px] h-[92px] rounded-full bg-white border-2 border-secondary flex items-center justify-center flex-col">
                          <span className="material-symbols-outlined text-secondary">
                            school
                          </span>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">
                            LMS
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center h-[100px]">
                        <div className="w-[92px] h-[92px] rounded-full bg-white border-2 border-secondary flex items-center justify-center flex-col">
                          <span className="material-symbols-outlined text-secondary">
                            hub
                          </span>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">
                            Field
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center h-[100px]">
                        <div className="w-[92px] h-[92px] rounded-full bg-white border-2 border-secondary flex items-center justify-center flex-col">
                          <span className="material-symbols-outlined text-secondary">
                            groups
                          </span>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">
                            HR
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center h-[100px]">
                        <div className="w-[92px] h-[92px] rounded-full bg-white border-2 border-secondary flex items-center justify-center flex-col">
                          <span className="material-symbols-outlined text-secondary">
                            monitoring
                          </span>
                          <span className="font-label-sm text-label-sm text-on-surface-variant">
                            Lake
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-md flex flex-wrap gap-sm">
                    {INTEGRATIONS.map((integration) => {
                      const isSelected = integration.id === selectedIntegrationId
                      return (
                        <button
                          key={integration.id}
                          type="button"
                          className={[
                            'px-md py-sm rounded-full border font-label-md text-label-md transition-all',
                            isSelected
                              ? 'border-secondary bg-secondary-fixed text-secondary'
                              : 'border-outline-variant bg-white text-on-surface-variant hover:border-secondary hover:text-secondary',
                          ].join(' ')}
                          onClick={() => setSelectedIntegrationId(integration.id)}
                        >
                          {integration.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border border-outline-variant bg-white overflow-hidden">
                  <div className="p-lg border-b border-outline-variant">
                    <p className="font-label-md text-label-md text-secondary uppercase tracking-widest">
                      Selected Integration
                    </p>
                    <h4 className="font-headline-md text-headline-md text-on-surface mt-xs">
                      {selectedIntegration.label}
                    </h4>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-sm">
                      {selectedIntegration.description}
                    </p>
                  </div>
                  <div className="p-lg">
                    <div className="rounded-xl border border-outline-variant bg-surface-container-lowest p-md">
                      <p className="font-label-md text-label-md text-on-surface">
                        Example Use Case
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
                        {selectedIntegration.example}
                      </p>
                    </div>

                    <div className="mt-md grid grid-cols-1 sm:grid-cols-3 gap-md">
                      <div className="rounded-xl border border-outline-variant bg-white p-md">
                        <p className="font-label-md text-label-md text-on-surface">
                          Trigger
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
                          Domain event
                        </p>
                      </div>
                      <div className="rounded-xl border border-outline-variant bg-white p-md">
                        <p className="font-label-md text-label-md text-on-surface">
                          Router
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
                          Policy + mapping
                        </p>
                      </div>
                      <div className="rounded-xl border border-outline-variant bg-white p-md">
                        <p className="font-label-md text-label-md text-on-surface">
                          Action
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
                          Adapter call
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-lg flex flex-col sm:flex-row items-center justify-between gap-md bg-white border border-outline-variant rounded-xl p-lg">
                  <div>
                    <p className="font-label-md text-label-md text-on-surface">
                      Want this as a real plugin framework?
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">
                      Define registries for content types, question types,
                      workflow policies, and integration adapters.
                    </p>
                  </div>
                  <Link
                    to="/contact-engineering"
                    className="px-xl py-md bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:shadow-lg transition-all w-full sm:w-auto text-center"
                  >
                    Talk to Engineering
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-margin py-[96px] bg-black" id="cta">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="font-headline-lg text-headline-lg text-white">
              Ready to mobilize?
            </h2>
            <p className="font-body-md text-body-md text-white/70 mt-sm max-w-2xl mx-auto">
              Join over 5,000 field operations teams using ITONA to deliver
              world-class service every day.
            </p>
            <div className="mt-lg flex flex-col sm:flex-row items-center justify-center gap-md">
              <Link
                to="/start-trial"
                className="px-xl py-md bg-white text-black font-label-md text-label-md rounded-lg hover:shadow-lg transition-all w-full sm:w-auto"
              >
                Get Started Free
              </Link>
              <Link
                to="/contact-sales"
                className="px-xl py-md border border-white/60 text-white font-label-md text-label-md rounded-lg hover:bg-white/10 transition-all w-full sm:w-auto"
              >
                Request a Demo
              </Link>
            </div>
          </div>
        </section>

        <footer className="px-margin py-xl bg-surface-container-lowest border-t border-outline-variant">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-gutter">
            <div>
              <p className="font-headline-md text-headline-md text-secondary">
                ITONA
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-sm">
                The definitive CRM for complex field operations.
              </p>
            </div>

            <div>
              <p className="font-label-md text-label-md text-on-surface">
                Legal
              </p>
              <div className="mt-sm space-y-xs">
                {['Privacy Policy', 'Terms of Service', 'Cookie Settings', 'Security'].map(
                  (label) => (
                    <a
                      key={label}
                      href="#"
                      className="block font-body-sm text-body-sm text-on-surface-variant hover:text-secondary transition-colors"
                    >
                      {label}
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto mt-lg pt-md border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-sm">
            <p className="font-label-sm text-label-sm text-on-surface-variant">
              © {new Date().getFullYear()} ITONA. All rights reserved.
            </p>
            <div className="flex items-center gap-md text-on-surface-variant">
              {['LinkedIn', 'X', 'YouTube'].map((label) => (
                <a
                  key={label}
                  href="#"
                  className="font-label-sm text-label-sm hover:text-secondary transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </footer>
              </>
            }
          />
          <Route path="/contact-sales" element={<ContactSales />} />
          <Route path="/start-trial" element={<StartTrial />} />
          <Route path="/watch-demo" element={<WatchDemo />} />
          <Route path="/contact-engineering" element={<ContactEngineering />} />
        </Routes>
      </main>
    </>
  )
}

export default App
