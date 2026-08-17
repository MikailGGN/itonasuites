import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import newDrumLogo from './assets/new_drum.png'

type Env =
  | 'Production (us-east-1)'
  | 'Staging (us-west-2)'
  | 'Development (local)'
  | 'Canary (global)'

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export default function ContactEngineering() {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [fullName, setFullName] = useState('')
  const [workEmail, setWorkEmail] = useState('')
  const [githubUsername, setGithubUsername] = useState('')
  const [environment, setEnvironment] = useState<Env>('Production (us-east-1)')
  const [description, setDescription] = useState('')

  useEffect(() => {
    const prev = document.title
    document.title = 'Contact Engineering | ITONA'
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

  function clearForm() {
    setFullName('')
    setWorkEmail('')
    setGithubUsername('')
    setEnvironment('Production (us-east-1)')
    setDescription('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (status !== 'idle') return

    if (!validateEmail(workEmail.trim()) || description.trim().length === 0) return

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
          page: 'contact-engineering',
          fromName: fullName.trim(),
          fromEmail: workEmail.trim(),
          cc: ['itservices@marbledee.com'],
          subject: 'Contact Engineering',
          message: description.trim(),
          meta: {
            githubUsername: githubUsername.trim(),
            environment,
          },
        }),
      })

      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error ?? 'Failed to send email.')
      }

      setStatus('sent')

      window.setTimeout(() => {
        setStatus('idle')
        clearForm()
      }, 2000)
    } catch (err) {
      setStatus('idle')
      setError(err instanceof Error ? err.message : 'Failed to send email.')
    }
  }

  return (
    <div
      className="min-h-screen bg-background text-on-surface"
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
        <div className="mb-xl">
          <div className="flex items-center gap-xs text-on-surface-variant font-label-md text-label-md mb-sm">
            <span>Infrastructure</span>
            <span className="material-symbols-outlined text-[14px]">
              chevron_right
            </span>
            <span className="text-secondary font-bold">Engineering Support</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-background">
            Contact Engineering
          </h1>
        </div>

        <div className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12 lg:col-span-8 space-y-gutter">
            <div className="p-lg rounded-xl border border-secondary/20 bg-secondary/5 flex items-start gap-md">
              <div className="p-sm bg-secondary-fixed rounded-lg text-on-secondary-fixed">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <div>
                <h3 className="font-label-lg text-label-lg text-on-surface">
                  Enterprise Support Active
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Priority routing enabled. Your request is sent to the on-call
                  engineering queue.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant p-xl rounded-xl">
              <form className="space-y-lg" onSubmit={onSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div className="space-y-xs">
                    <label className="font-label-md text-label-md text-on-surface-variant block">
                      Full Name
                    </label>
                    <input
                      className="w-full px-md py-sm rounded-lg border border-outline-variant bg-surface-container-low focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none font-body-md text-body-md"
                      placeholder="John Doe"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-xs">
                    <label className="font-label-md text-label-md text-on-surface-variant block">
                      Work Email
                    </label>
                    <input
                      className="w-full px-md py-sm rounded-lg border border-outline-variant bg-surface-container-low focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none font-body-md text-body-md"
                      placeholder="you@company.com"
                      type="email"
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div className="space-y-xs">
                    <label className="font-label-md text-label-md text-on-surface-variant block">
                      GitHub Username
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                        terminal
                      </span>
                      <input
                        className="w-full pl-10 pr-md py-sm rounded-lg border border-outline-variant bg-surface-container-low focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none font-body-md text-body-md"
                        placeholder="octocat"
                        type="text"
                        value={githubUsername}
                        onChange={(e) => setGithubUsername(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-xs">
                    <label className="font-label-md text-label-md text-on-surface-variant block">
                      Environment
                    </label>
                    <select
                      className="w-full px-md py-sm rounded-lg border border-outline-variant bg-surface-container-low focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none font-body-md text-body-md appearance-none"
                      value={environment}
                      onChange={(e) => setEnvironment(e.target.value as Env)}
                    >
                      <option>Production (us-east-1)</option>
                      <option>Staging (us-west-2)</option>
                      <option>Development (local)</option>
                      <option>Canary (global)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-xs">
                  <label className="font-label-md text-label-md text-on-surface-variant block">
                    Technical Description
                  </label>
                  <textarea
                    className="w-full px-md py-md rounded-lg border border-outline-variant bg-surface-container-low focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all outline-none font-body-md text-body-md resize-none"
                    placeholder="Describe the stack trace, infrastructure changes, or unexpected behavior..."
                    rows={6}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                <div className="flex items-center justify-between pt-md gap-md flex-col sm:flex-row">
                  <div className="flex gap-md flex-wrap justify-center sm:justify-start w-full sm:w-auto">
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept=".log,.txt,.json,.zip"
                    />
                    <button
                      className="px-lg py-sm rounded-lg border border-on-surface font-label-lg text-label-lg hover:bg-surface-container transition-colors"
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      Attach Logs
                    </button>
                    <button
                      className="px-lg py-sm text-secondary font-label-lg text-label-lg hover:underline"
                      type="button"
                      onClick={clearForm}
                    >
                      Clear Form
                    </button>
                  </div>

                  <button
                    className={[
                      'px-xl py-sm rounded-lg font-label-lg text-label-lg transition-all active:scale-95 flex items-center justify-center gap-sm w-full sm:w-auto',
                      status === 'sent'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-secondary-fixed text-on-secondary-fixed hover:brightness-105',
                      status !== 'idle' ? 'opacity-80' : '',
                    ].join(' ')}
                    type="submit"
                    disabled={
                      status !== 'idle' ||
                      !validateEmail(workEmail.trim()) ||
                      description.trim().length === 0
                    }
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-[18px]">
                          sync
                        </span>
                        Sending...
                      </>
                    ) : status === 'sent' ? (
                      <>
                        <span className="material-symbols-outlined text-[18px]">
                          check_circle
                        </span>
                        Ticket Sent
                      </>
                    ) : (
                      'Open Technical Ticket'
                    )}
                  </button>
                </div>

                {error ? (
                  <p className="font-label-sm text-label-sm text-error">
                    {error}
                  </p>
                ) : null}
              </form>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-gutter">
            <div className="bg-surface-container-lowest border border-outline-variant p-lg rounded-xl">
              <h3 className="font-label-lg text-label-lg mb-md flex items-center justify-between gap-md flex-wrap">
                <span>System Health</span>
                <span className="flex items-center gap-xs font-normal text-on-surface-variant">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  All Systems Operational
                </span>
              </h3>

              <div className="space-y-md">
                <div className="flex justify-between items-center text-body-sm">
                  <span className="text-on-surface-variant">API Gateway</span>
                  <span className="font-mono text-secondary">99.99%</span>
                </div>
                <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full w-[99%]"></div>
                </div>
                <div className="flex justify-between items-center text-body-sm pt-sm">
                  <span className="text-on-surface-variant">Core Engine</span>
                  <span className="font-mono text-secondary">24ms latency</span>
                </div>
                <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full w-[85%]"></div>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant p-lg rounded-xl">
              <h3 className="font-label-lg text-label-lg mb-md">
                Technical Resources
              </h3>
              <div className="grid grid-cols-1 gap-sm">
                {[
                  { icon: 'api', label: 'API Documentation' },
                  { icon: 'data_object', label: 'CLI Docs' },
                  { icon: 'monitoring', label: 'Real-time Metrics' },
                ].map((item) => (
                  <a
                    key={item.label}
                    className="group flex items-center justify-between p-md bg-surface-container-low rounded-lg hover:bg-secondary-fixed/40 transition-colors"
                    href="#"
                  >
                    <div className="flex items-center gap-md">
                      <span className="material-symbols-outlined text-secondary">
                        {item.icon}
                      </span>
                      <span className="font-label-lg text-label-lg">
                        {item.label}
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="relative h-48 rounded-xl overflow-hidden border border-outline-variant group">
              <img
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                alt="Infrastructure"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuChrDb_bLyue9UFhwgFoHL52aUmGcLkXPx_1nlZd25Q5OOl_TpBczbb7HvaXpkbhEA-SuoGuBkIiPBc7YoOo7Yyssq0Y_HFdz0EhbkhCu3lKTLMzULvuKrxdASz9WuYYVTyhFna3ln_FN9U0WbSXp6PPKW1Of-_5ryBC5B1Ljo6NGvr5FnpJL0wMD2RyQPvtCfzkbwMu-RG-ikYkWIGn-u2r84FJITOU8lEmZYu3TYC22I23Hn5eIolHVRc3RNYCyEEboXXojFaKVg"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-lg">
                <span className="text-white font-label-lg text-label-lg">
                  Infrastructure Insight
                </span>
                <span className="text-white/80 font-body-sm text-body-sm">
                  Global Nodes: 242 Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full bg-surface-container-low border-t border-outline-variant mt-xl">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 md:px-12 py-lg max-w-7xl mx-auto gap-md">
          <div className="flex flex-col gap-xs mb-md md:mb-0 text-center md:text-left">
            <span className="font-body-lg text-body-lg font-black text-on-surface">
              ITONA
            </span>
            <span className="font-label-md text-label-md text-secondary">
              © {new Date().getFullYear()} ITONA. All rights reserved.
            </span>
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
