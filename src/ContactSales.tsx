import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import newDrumLogo from './assets/new_drum.png'

type CompanySize = '1-50' | '51-200' | '201-1000' | '1000+'

type ContactSalesForm = {
  fullName: string
  workEmail: string
  companyName: string
  companySize: CompanySize
  projectDetails: string
  consent: boolean
}

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export default function ContactSales() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [form, setForm] = useState<ContactSalesForm>({
    fullName: '',
    workEmail: '',
    companyName: '',
    companySize: '1-50',
    projectDetails: '',
    consent: false,
  })
  const location = useLocation()

  useEffect(() => {
    const prev = document.title
    document.title = 'Contact Sales | ITONA'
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
      form.fullName.trim().length > 0 &&
      validateEmail(form.workEmail.trim()) &&
      form.companyName.trim().length > 0 &&
      form.projectDetails.trim().length > 0 &&
      form.consent
    )
  }, [form.companyName, form.consent, form.fullName, form.projectDetails, form.workEmail])

  const purchaseVoucher = useMemo(() => {
    const params = new URLSearchParams(location.search)
    const intent = (params.get('intent') ?? '').trim()
    const modulesRaw = (params.get('modules') ?? '').trim()
    const modules = modulesRaw
      ? Array.from(
          new Set(
            modulesRaw
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
          ),
        )
      : []

    return { intent, modules }
  }, [location.search])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!canSubmit || status !== 'idle') return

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
          page: 'contact-sales',
          fromName: form.fullName.trim(),
          fromEmail: form.workEmail.trim(),
          subject: 'Contact Sales',
          message: form.projectDetails.trim(),
          meta: {
            companyName: form.companyName.trim(),
            companySize: form.companySize,
            intent: purchaseVoucher.intent,
            modules: purchaseVoucher.modules,
          },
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
    <div className="min-h-screen bg-surface text-on-surface" style={{ fontFamily: 'Geist, system-ui, sans-serif' }}>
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

      <main className="min-h-screen flex flex-col items-center pt-24">
        <section className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-lg pb-xl grid grid-cols-1 md:grid-cols-12 gap-xl">
          <div className="md:col-span-5 flex flex-col">
            <span className="font-label-lg text-label-lg text-secondary uppercase tracking-wider mb-sm">
              Scale Faster
            </span>
            <h1 className="font-headline-lg text-headline-lg text-on-background mb-lg">
              Build the future of enterprise with ITONA.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-xl">
              Join high-performance teams that rely on ITONA to coordinate field
              work, evidence, and operations at scale.
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="bg-surface-container-lowest p-xl rounded-xl border border-outline-variant shadow-sm">
              {purchaseVoucher.modules.length > 0 ? (
                <div className="mb-xl rounded-xl border border-[#F59E0B] bg-[#FFFBEB] p-md">
                  <div className="flex items-start justify-between gap-md">
                    <div>
                      <p className="font-label-md text-label-md text-on-surface">
                        Sales voucher
                      </p>
                      <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">
                        Intent to purchase • {purchaseVoucher.modules.length}{' '}
                        selected
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-[#B45309]">
                      sell
                    </span>
                  </div>
                  <div className="mt-md flex flex-wrap gap-sm">
                    {purchaseVoucher.modules.map((m) => (
                      <span
                        key={m}
                        className="inline-flex items-center rounded-full bg-white border border-[#FCD34D] px-sm py-[6px] font-label-sm text-label-sm text-on-surface"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
              <h2 className="font-headline-sm text-headline-sm mb-xl text-on-surface">
                Submit your project details
              </h2>

              <form className="space-y-lg" onSubmit={onSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div className="flex flex-col gap-xs group">
                    <label className="font-label-md text-label-md text-on-surface-variant group-focus-within:text-secondary">
                      Full Name
                    </label>
                    <input
                      className="w-full px-md py-sm rounded-lg border border-outline-variant bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
                      placeholder="John Doe"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, fullName: e.target.value }))
                      }
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-xs group">
                    <label className="font-label-md text-label-md text-on-surface-variant group-focus-within:text-secondary">
                      Work Email
                    </label>
                    <input
                      className="w-full px-md py-sm rounded-lg border border-outline-variant bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
                      placeholder="john@company.com"
                      type="email"
                      value={form.workEmail}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, workEmail: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div className="flex flex-col gap-xs group">
                    <label className="font-label-md text-label-md text-on-surface-variant group-focus-within:text-secondary">
                      Company Name
                    </label>
                    <input
                      className="w-full px-md py-sm rounded-lg border border-outline-variant bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
                      placeholder="Acme Corp"
                      type="text"
                      value={form.companyName}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, companyName: e.target.value }))
                      }
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-xs group">
                    <label className="font-label-md text-label-md text-on-surface-variant group-focus-within:text-secondary">
                      Company Size
                    </label>
                    <select
                      className="w-full px-md py-sm rounded-lg border border-outline-variant bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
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
                </div>

                <div className="flex flex-col gap-xs group">
                  <label className="font-label-md text-label-md text-on-surface-variant group-focus-within:text-secondary">
                    Project Details
                  </label>
                  <textarea
                    className="w-full px-md py-sm rounded-lg border border-outline-variant bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all font-body-md"
                    placeholder="How can our technical solutions support your goals?"
                    rows={4}
                    value={form.projectDetails}
                    onChange={(e) =>
                      setForm((s) => ({
                        ...s,
                        projectDetails: e.target.value,
                      }))
                    }
                    required
                  ></textarea>
                </div>

                <div className="flex items-center gap-sm">
                  <input
                    className="rounded border-outline-variant text-secondary focus:ring-secondary"
                    id="consent"
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) =>
                      setForm((s) => ({ ...s, consent: e.target.checked }))
                    }
                  />
                  <label
                    className="font-label-sm text-label-sm text-on-surface-variant"
                    htmlFor="consent"
                  >
                    I agree to the{' '}
                    <a className="text-secondary hover:underline" href="#">
                      Privacy Policy
                    </a>{' '}
                    and receiving communications from ITONA.
                  </label>
                </div>

                <button
                  className={[
                    'w-full py-md rounded-lg font-label-lg text-label-lg active:scale-[0.98] transition-all shadow-lg',
                    status === 'sent'
                      ? 'bg-emerald-600 text-white shadow-emerald-600/10'
                      : 'bg-secondary text-on-secondary shadow-secondary/10 hover:brightness-110',
                    status !== 'idle' || !canSubmit ? 'opacity-70' : '',
                  ].join(' ')}
                  type="submit"
                  disabled={!canSubmit || status !== 'idle'}
                >
                  {status === 'idle'
                    ? 'Send Request'
                    : status === 'sending'
                      ? 'Transmitting...'
                      : 'Request Sent'}
                </button>

                {error ? (
                  <p className="font-label-sm text-label-sm text-error">
                    {error}
                  </p>
                ) : null}

                {!validateEmail(form.workEmail) && form.workEmail.length > 0 ? (
                  <p className="font-label-sm text-label-sm text-error">
                    Please enter a valid email address.
                  </p>
                ) : null}
              </form>
            </div>

            <div className="mt-lg flex flex-col md:flex-row gap-lg justify-between">
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-secondary">
                  support_agent
                </span>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">
                    Average Response Time
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    &lt; 2 Business Hours
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <span className="material-symbols-outlined text-secondary">
                  calendar_month
                </span>
                <div>
                  <p className="font-label-md text-label-md text-on-surface">
                    Direct Booking
                  </p>
                  <a
                    className="font-body-sm text-body-sm text-secondary hover:underline"
                    href="#"
                  >
                    Schedule a demo instead
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full bg-surface-container-low py-xl border-t border-outline-variant">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
              {[
                { value: '99.99%', label: 'Uptime SLA Guaranteed' },
                { value: '24/7', label: 'Technical Support' },
                { value: '150+', label: 'Global Coverage' },
                { value: 'SOC2', label: 'Certified Security Compliance' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-surface-container-lowest p-lg border border-outline-variant rounded-xl"
                >
                  <p className="font-headline-md text-headline-md text-secondary">
                    {s.value}
                  </p>
                  <p className="font-label-md text-label-md text-on-surface-variant">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 md:px-12 py-lg max-w-7xl mx-auto gap-md">
          <div className="text-center md:text-left">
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
                  className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
                  href="#"
                >
                  {label}
                </a>
              ),
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}
