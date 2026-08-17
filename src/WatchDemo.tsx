import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import newDrumLogo from './assets/new_drum.png'

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export default function WatchDemo() {
  const [isOpen, setIsOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)
  const [fullName, setFullName] = useState('')
  const [workEmail, setWorkEmail] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    const prev = document.title
    document.title = 'Watch Demo | ITONA'
    return () => {
      document.title = prev
    }
  }, [])

  useEffect(() => {
    if (!mobileNavOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileNavOpen])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (status !== 'idle') return
    if (!validateEmail(workEmail.trim())) return

    setError(null)
    setStatus('sending')

    try {
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          page: 'watch-demo',
          fromName: fullName.trim(),
          fromEmail: workEmail.trim(),
          cc: ['itservices@marbledee.com'],
          subject: 'Watch Demo Follow-up',
          message: notes.trim(),
        }),
      })

      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error ?? 'Failed to send email.')
      }

      setStatus('sent')
    } catch (err) {
      setStatus('idle')
      setError(err instanceof Error ? err.message : 'Failed to send email.')
    }
  }

  return (
    <div
      className="min-h-screen bg-background text-on-surface font-body-md selection:bg-secondary-fixed selection:text-on-secondary-fixed"
      style={{ fontFamily: 'Geist, system-ui, sans-serif' }}
    >
      <div className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-[#071a2a]/20 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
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
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
              <Link to="/#capabilities" className="hover:text-white transition-colors">
                Capabilities
              </Link>
              <Link to="/contact-sales" className="hover:text-white transition-colors">
                Pricing
              </Link>
              <Link to="/#ecosystem" className="hover:text-white transition-colors">
                Solutions
              </Link>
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
              <Link
                to="/#capabilities"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => setMobileNavOpen(false)}
              >
                Capabilities
              </Link>
              <Link
                to="/contact-sales"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => setMobileNavOpen(false)}
              >
                Pricing
              </Link>
              <Link
                to="/#ecosystem"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/5 transition-colors"
                onClick={() => setMobileNavOpen(false)}
              >
                Solutions
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-xl pt-24">
        <header className="mb-xl text-center md:text-left">
          <div className="inline-flex items-center px-sm py-xs bg-secondary-fixed text-on-secondary-fixed rounded-full mb-md">
            <span
              className="material-symbols-outlined text-[16px] mr-xs"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              play_circle
            </span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider">
              Product Tour
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-background mb-sm">
            See ITONA in action
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            A short walkthrough of the ITONA ecosystem — built for modern field
            operations, extensible modules, and real-time coordination.
          </p>
        </header>

        <section className="relative group mb-xl overflow-hidden rounded-xl border border-outline-variant bg-black aspect-video flex items-center justify-center">
          <img
            alt="ITONA dashboard preview"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLQU-z0dbn-ShZXgz7xuGpsbnjEXwmRnHgpeoHWuqTPCrfAUsqUyUKFE6Ck9087y_pq43DTAUfeTPclVXY8ORsl-F2V1j4eqDRo0obFTObY-EtYBX4gTuy2aq2jtJeU7lcM0EFVQ3khWBgjm9WBmDRtdAU7oU6oKFqH9EPd6SnXncVlRpOw-8y3Yg6zFAf8CLEevWnTk2e3CjH00Fd2PZmGHNejtKf-ydd4SD-fIf1VCARoWJzPAzyGsa2yiiLlpVlMYPo0OeZ8LY"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

          <button
            type="button"
            className="relative z-10 w-24 h-24 bg-secondary text-on-secondary rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 scale-100 hover:scale-110 active:scale-95"
            onClick={() => setIsOpen(true)}
          >
            <span
              className="material-symbols-outlined text-[48px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              play_arrow
            </span>
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-lg flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center gap-md text-white/90">
              <span className="material-symbols-outlined cursor-pointer">
                pause
              </span>
              <span className="material-symbols-outlined cursor-pointer">
                volume_up
              </span>
              <span className="font-label-md text-label-md">02:45 / 05:00</span>
            </div>
            <div className="flex-1 mx-xl h-1 bg-white/20 rounded-full overflow-hidden relative">
              <div className="absolute inset-y-0 left-0 bg-secondary w-[55%]"></div>
            </div>
            <div className="flex items-center gap-md text-white/90">
              <span className="material-symbols-outlined cursor-pointer">
                settings
              </span>
              <span className="material-symbols-outlined cursor-pointer">
                fullscreen
              </span>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
          <div className="md:col-span-8">
            <h2 className="font-headline-sm text-headline-sm mb-lg text-on-surface">
              What&apos;s inside
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
              {[
                {
                  icon: 'bolt',
                  title: 'Rapid Deployment',
                  body: 'Launch teams and workflows quickly with configurable modules and templates.',
                },
                {
                  icon: 'monitoring',
                  title: 'Deep Analytics',
                  body: 'Unified reporting across attendance, operations, and outcomes.',
                },
                {
                  icon: 'shield_with_heart',
                  title: 'Enterprise Security',
                  body: 'Built for compliance and privacy with secure-by-default workflows.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-lg bg-surface-container-lowest border border-outline-variant rounded-xl hover:border-secondary transition-colors"
                >
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary mb-md">
                    <span className="material-symbols-outlined">{card.icon}</span>
                  </div>
                  <h3 className="font-label-lg text-label-lg mb-xs">
                    {card.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 h-full">
            <div className="sticky top-24 p-xl bg-surface-container border border-outline-variant rounded-xl flex flex-col gap-lg">
              <div>
                <h3 className="font-headline-sm text-headline-sm mb-sm">
                  Need a closer look?
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Schedule a personalized deep-dive with our solutions team.
                </p>
              </div>
              <ul className="space-y-md">
                {['Personalized Q&A', 'Architecture Review', 'Pricing Guidance'].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-sm">
                      <span
                        className="material-symbols-outlined text-secondary"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                      <span className="font-body-sm text-body-sm">{t}</span>
                    </li>
                  ),
                )}
              </ul>
              <div className="flex flex-col gap-sm">
                <Link
                  to="/contact-sales"
                  className="w-full py-md bg-secondary text-on-secondary font-label-lg text-label-lg rounded-lg shadow-md hover:brightness-110 transition-all active:scale-[0.98] text-center"
                >
                  Custom Deep Dive
                </Link>
                <Link
                  to="/contact-sales"
                  className="w-full py-md bg-transparent border border-outline-variant text-on-surface font-label-lg text-label-lg rounded-lg hover:bg-surface-container-high transition-all active:scale-[0.98] text-center"
                >
                  Book Demo
                </Link>
              </div>

              <form className="pt-md border-t border-outline-variant flex flex-col gap-sm" onSubmit={onSubmit}>
                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant">
                    Full Name
                  </label>
                  <input
                    className="w-full px-md py-sm rounded-lg border border-outline-variant bg-surface-container-low focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none font-body-md"
                    placeholder="John Doe"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant">
                    Work Email
                  </label>
                  <input
                    className="w-full px-md py-sm rounded-lg border border-outline-variant bg-surface-container-low focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none font-body-md"
                    placeholder="you@company.com"
                    type="email"
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="flex flex-col gap-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant">
                    What would you like to see?
                  </label>
                  <textarea
                    className="w-full px-md py-sm rounded-lg border border-outline-variant bg-surface-container-low focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none font-body-md resize-none"
                    placeholder="Modules, workflows, integrations..."
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <button
                  className={[
                    'w-full py-md rounded-lg font-label-lg text-label-lg active:scale-[0.98] transition-all shadow-md',
                    status === 'sent'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-secondary-fixed text-on-secondary-fixed hover:brightness-105',
                    status !== 'idle' ? 'opacity-80' : '',
                  ].join(' ')}
                  type="submit"
                  disabled={status !== 'idle' || !validateEmail(workEmail.trim())}
                >
                  {status === 'idle'
                    ? 'Email Me the Demo'
                    : status === 'sending'
                      ? 'Sending...'
                      : 'Sent'}
                </button>

                {error ? (
                  <p className="font-label-sm text-label-sm text-error">
                    {error}
                  </p>
                ) : null}
              </form>

              <div className="pt-md border-t border-outline-variant flex items-center justify-center gap-lg">
                {[
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuCtrV0B7_R3Y6-hw9oi3uXXerG2yAOwEN52Ev8zlQfBiNpPnsVBj2HKGKmG-oArVCak4Z3LJTzJ9mufOpUl4bx0jusr9qozs6xXGioTaMpX_XUq3glofoyEKmoS4UnpB7l1v_0CBxXb2Huj7Sr8BqJX3W4xrDad8J9szRM2F54z35lTwg4udXPDIEpRsQJEue_W5Dz8MSdm55a9VZxdid_B5o2tMbZgP58E3t9JWFPHDMM_tApT2yXwkSH6y4fQ4h4JdTinEMUdS3g',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuCJKERTHTif6hudsIvUDi1OJP_UyjrYZCmLNJZoxRaVVNT1lUgJZX8MQOc5xhH8XgQY_SLw7ms3gs6vKNc2QXA0Wh7wv19B3IPPneo9DUZRaFCMmrrYTDBvZC9lMkY0rTLoGm51UjGlRDY8GmwCVlPR4ljqrpkySLrAC65nnvDDBuYRXoEQ6fItV4v1izHzlq44fYAVTkvn1Y9IOgPWafNiMvH37LRA8O6MSJFH1ZizZONirHAhlWWR48Ymz_bm2x6VSjoL2Idckww',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuCY7RA9yrSdSgg59wiz9BxCUkH004mphNRDYxc_xmOriObQl_943zImjFYNoSthuhwjGAGsNPbXny0WDaDy23Kyj6bkgZ8cDBJ5jXMEcJXNyKNqWAZAHSs096XW5j9YZZuqlYIw3Ga_9UItuxStzjYBVDXyIJ4AAsSat_fvJzxyfw_rUYOPfVZH7W_yu7Nx7Gw53YsvxqgmN3kcQsAtIwF7EmXoGAob-RZeNkw0D7_PsEBwf9p_6cJ4DgdL3dV92VfZNoiptluAURs',
                ].map((src) => (
                  <img
                    key={src}
                    alt="Partner logo"
                    className="w-10 h-10 grayscale rounded-full opacity-50"
                    src={src}
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full bg-surface-container-low border-t border-outline-variant mt-xl">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 md:px-12 py-lg max-w-7xl mx-auto gap-md">
          <div className="mb-md md:mb-0 text-center md:text-left">
            <span className="font-body-lg text-body-lg font-black text-on-surface">
              ITONA
            </span>
            <p className="font-label-md text-label-md text-on-surface-variant mt-xs">
              © {new Date().getFullYear()} ITONA. All rights reserved.
            </p>
          </div>
          <div className="flex gap-lg flex-wrap justify-center">
            {['Privacy Policy', 'Terms of Service', 'Security', 'Status'].map(
              (label) => (
                <a
                  key={label}
                  className="text-on-surface-variant font-label-md text-label-md hover:text-secondary transition-colors cursor-pointer"
                  href="#"
                >
                  {label}
                </a>
              ),
            )}
          </div>
        </div>
      </footer>

      {isOpen ? (
        <div
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-4xl bg-black rounded-xl border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-md py-sm border-b border-white/10">
              <p className="font-label-md text-label-md text-white/80">
                Product Tour
              </p>
              <button
                type="button"
                className="text-white/80 hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="aspect-video bg-black flex items-center justify-center">
              <p className="font-body-md text-body-md text-white/70">
                Demo video placeholder
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
