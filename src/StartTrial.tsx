import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import newDrumLogo from './assets/new_drum.png'

type CompanySize = '1-50' | '51-200' | '201-1000' | '1000+'

type TrialForm = {
  email: string
  password: string
  fullName: string
  company: string
  companySize: CompanySize
}

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export default function StartTrial() {
  const [status, setStatus] = useState<'idle' | 'creating' | 'created'>('idle')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [form, setForm] = useState<TrialForm>({
    email: '',
    password: '',
    fullName: '',
    company: '',
    companySize: '1-50',
  })

  useEffect(() => {
    const prev = document.title
    document.title = 'Start Your Free Trial | ITONA'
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

  const canSubmit = useMemo(() => {
    return (
      validateEmail(form.email.trim()) &&
      form.password.trim().length >= 8 &&
      form.fullName.trim().length > 0 &&
      form.company.trim().length > 0
    )
  }, [form.company, form.email, form.fullName, form.password])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!canSubmit || status !== 'idle') return

    setStatus('creating')

    try {
      localStorage.setItem(
        'itona_trial_signup_last_submission',
        JSON.stringify({ ...form, submittedAt: new Date().toISOString() }),
      )
    } catch {
      // ignore
    }

    window.setTimeout(() => {
      setStatus('created')
    }, 1200)
  }

  return (
    <div
      className="bg-surface text-on-surface min-h-screen flex flex-col"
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
              <div className="text-sm font-semibold text-white tracking-wide">
                ITONA
              </div>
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

      <main className="flex-grow flex items-center justify-center py-xl pt-24">
        <div className="max-w-7xl w-full px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
          <div className="hidden md:flex flex-col space-y-xl pr-lg">
            <div>
              <h1 className="font-headline-lg text-headline-lg mb-md">
                Accelerate your workflow with ITONA.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                Join teams building operational excellence with a modular CRM for
                field execution, evidence, and dispatch.
              </p>
            </div>

            <div className="space-y-md">
              <div className="grid grid-cols-2 gap-md">
                <div className="p-lg bg-surface-container-low border border-outline-variant rounded-xl">
                  <span
                    className="material-symbols-outlined text-secondary mb-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    workspace_premium
                  </span>
                  <h3 className="font-label-lg text-label-lg block mb-xs">
                    Full feature access
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Experience key capabilities during your 14-day trial.
                  </p>
                </div>
                <div className="p-lg bg-surface-container-low border border-outline-variant rounded-xl">
                  <span
                    className="material-symbols-outlined text-secondary mb-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    credit_card_off
                  </span>
                  <h3 className="font-label-lg text-label-lg block mb-xs">
                    No credit card required
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Start immediately without entering payment details.
                  </p>
                </div>
                <div className="col-span-2 p-lg bg-secondary text-on-secondary rounded-xl flex items-center justify-between overflow-hidden relative group">
                  <div className="z-10">
                    <h3 className="font-headline-sm text-headline-sm">
                      Operational Excellence
                    </h3>
                    <p className="font-body-md text-body-md opacity-90">
                      Designed for reliable day-to-day operations.
                    </p>
                  </div>
                  <div className="absolute -right-4 top-0 opacity-10 group-hover:scale-110 transition-transform duration-500">
                    <span className="material-symbols-outlined !text-[120px]">
                      speed
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className="w-full flex justify-center md:justify-end">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-xl w-full max-w-md shadow-sm">
              <div className="mb-xl">
                <h2 className="font-headline-sm text-headline-sm mb-xs">
                  Start your free trial
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  No commitments. Cancel anytime.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-md mb-xl">
                <button
                  type="button"
                  className="flex items-center justify-center gap-sm py-sm border border-outline-variant text-on-surface rounded-lg hover:bg-surface-container-low transition-colors active:scale-95 duration-200"
                >
                  <img
                    alt="Google"
                    className="w-4 h-4"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3Uuhu_GyeUJLMGlxef99ulyofsx-uf9TjGck06CmqiDUDGx9UuyeTS1xSP_Bg98D2SBW-f47KEpU7HTguvGzMRJpxitE5JClhTp8NJTRHtMVZtkHvnmWt_NKDaQ658Qy5XDpt9L58FfBD0rxbLXywS1ShiB6CPWn0XdaHpXXfTGLqsPw5rvtYQU8s8SRHECVqDoGxDqZhpGOxw4YqrWRhTkgILL1SXdvR3gBJAmCFX8McDevftiiNrG5TruU10-QwJvGtRcD4o4U"
                  />
                  <span className="font-label-lg text-label-lg">Google</span>
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-sm py-sm border border-outline-variant text-on-surface rounded-lg hover:bg-surface-container-low transition-colors active:scale-95 duration-200"
                >
                  <span className="material-symbols-outlined !text-[16px]">
                    code
                  </span>
                  <span className="font-label-lg text-label-lg">GitHub</span>
                </button>
              </div>

              <div className="relative flex items-center mb-xl">
                <div className="flex-grow border-t border-outline-variant"></div>
                <span className="px-md font-label-sm text-label-sm text-on-surface-variant bg-surface-container-lowest uppercase tracking-wider">
                  Or continue with email
                </span>
                <div className="flex-grow border-t border-outline-variant"></div>
              </div>

              <form className="space-y-lg" onSubmit={onSubmit}>
                <div>
                  <label
                    className="block font-label-lg text-label-lg text-on-surface mb-xs"
                    htmlFor="fullName"
                  >
                    Full Name
                  </label>
                  <input
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
                    id="fullName"
                    placeholder="John Doe"
                    type="text"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, fullName: e.target.value }))
                    }
                    required
                  />
                </div>

                <div>
                  <label
                    className="block font-label-lg text-label-lg text-on-surface mb-xs"
                    htmlFor="company"
                  >
                    Company
                  </label>
                  <input
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
                    id="company"
                    placeholder="Acme Corp"
                    type="text"
                    value={form.company}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, company: e.target.value }))
                    }
                    required
                  />
                </div>

                <div>
                  <label
                    className="block font-label-lg text-label-lg text-on-surface mb-xs"
                    htmlFor="size"
                  >
                    Company Size
                  </label>
                  <select
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
                    id="size"
                    value={form.companySize}
                    onChange={(e) =>
                      setForm((s) => ({
                        ...s,
                        companySize: e.target.value as CompanySize,
                      }))
                    }
                  >
                    <option value="1-50">1-50 employees</option>
                    <option value="51-200">51-200 employees</option>
                    <option value="201-1000">201-1000 employees</option>
                    <option value="1000+">1000+ employees</option>
                  </select>
                </div>

                <div>
                  <label
                    className="block font-label-lg text-label-lg text-on-surface mb-xs"
                    htmlFor="email"
                  >
                    Work Email
                  </label>
                  <input
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
                    id="email"
                    placeholder="name@company.com"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, email: e.target.value }))
                    }
                    required
                  />
                </div>

                <div>
                  <label
                    className="block font-label-lg text-label-lg text-on-surface mb-xs"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <input
                    className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
                    id="password"
                    placeholder="••••••••"
                    type="password"
                    value={form.password}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, password: e.target.value }))
                    }
                    required
                  />
                  <p className="mt-xs font-label-sm text-label-sm text-on-surface-variant">
                    Must be at least 8 characters.
                  </p>
                </div>

                {!validateEmail(form.email) && form.email.length > 0 ? (
                  <p className="font-label-sm text-label-sm text-error">
                    Enter a valid email address.
                  </p>
                ) : null}

                <button
                  className={[
                    'w-full py-md rounded-lg font-label-lg text-label-lg transition-colors active:scale-95 duration-200 flex items-center justify-center gap-sm',
                    status === 'created'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-secondary text-on-secondary hover:brightness-110',
                    !canSubmit || status !== 'idle' ? 'opacity-70' : '',
                  ].join(' ')}
                  type="submit"
                  disabled={!canSubmit || status !== 'idle'}
                >
                  {status === 'idle'
                    ? 'Create Account'
                    : status === 'creating'
                      ? 'Creating...'
                      : 'Account Created'}
                  <span className="material-symbols-outlined !text-[18px]">
                    arrow_forward
                  </span>
                </button>

                <p className="font-label-sm text-label-sm text-on-surface-variant text-center">
                  By clicking “Create Account”, you agree to our{' '}
                  <a className="text-secondary underline" href="#">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a className="text-secondary underline" href="#">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full bg-surface-container-low border-t border-outline-variant mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 md:px-12 py-lg max-w-7xl mx-auto gap-md">
          <div className="font-body-lg text-body-lg font-black text-on-surface mb-md md:mb-0">
            ITONA
          </div>
          <div className="flex flex-col md:flex-row items-center gap-xl">
            <div className="flex gap-md flex-wrap justify-center">
              {['Privacy Policy', 'Terms of Service', 'Security', 'Status'].map(
                (label) => (
                  <a
                    key={label}
                    className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
                    href="#"
                  >
                    {label}
                  </a>
                ),
              )}
            </div>
            <div className="font-label-md text-label-md text-secondary">
              © {new Date().getFullYear()} ITONA. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
