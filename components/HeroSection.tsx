import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-surface-light px-4 py-2 text-sm text-secondary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for new projects
            </div>

            <h1 className="mb-6 text-5xl font-bold leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
              We craft{' '}
              <span className="text-gradient">digital experiences</span> that
              inspire.
            </h1>

            <p className="mb-10 max-w-xl text-lg leading-relaxed text-secondary">
              Nexus Studio is a premium design and development partner for brands
              that refuse to blend in. We build websites, products, and identities
              that command attention.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/20"
              >
                View Our Work
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-surface-light px-8 py-4 text-sm font-semibold text-primary transition-all hover:border-white/[0.16] hover:bg-surface-lighter"
              >
                Start a Project
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative aspect-square max-w-lg">
              <div className="absolute inset-0 rounded-3xl border border-white/[0.06] bg-surface-light p-8">
                <svg
                  viewBox="0 0 400 400"
                  className="h-full w-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="heroGrad1"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                      <stop
                        offset="100%"
                        stopColor="#a855f7"
                        stopOpacity="0.1"
                      />
                    </linearGradient>
                    <linearGradient
                      id="heroGrad2"
                      x1="100%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
                      <stop
                        offset="100%"
                        stopColor="#a855f7"
                        stopOpacity="0.05"
                      />
                    </linearGradient>
                  </defs>

                  {/* Grid lines */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <g key={i}>
                      <line
                        x1={(i + 1) * 80}
                        y1="0"
                        x2={(i + 1) * 80}
                        y2="400"
                        stroke="rgba(255,255,255,0.04)"
                        strokeWidth="1"
                      />
                      <line
                        x1="0"
                        y1={(i + 1) * 80}
                        x2="400"
                        y2={(i + 1) * 80}
                        stroke="rgba(255,255,255,0.04)"
                        strokeWidth="1"
                      />
                    </g>
                  ))}

                  {/* Main shapes */}
                  <rect
                    x="40"
                    y="40"
                    width="160"
                    height="160"
                    rx="24"
                    fill="url(#heroGrad1)"
                    stroke="rgba(99,102,241,0.2)"
                    strokeWidth="1"
                  />
                  <rect
                    x="200"
                    y="200"
                    width="160"
                    height="160"
                    rx="24"
                    fill="url(#heroGrad2)"
                    stroke="rgba(99,102,241,0.15)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="280"
                    cy="120"
                    r="60"
                    fill="rgba(99,102,241,0.1)"
                    stroke="rgba(99,102,241,0.2)"
                    strokeWidth="1"
                  />
                  <circle cx="120" cy="280" r="40" fill="rgba(168,85,247,0.1)" />

                  {/* Connection lines */}
                  <line
                    x1="200"
                    y1="200"
                    x2="120"
                    y2="280"
                    stroke="rgba(99,102,241,0.2)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="200"
                    y1="200"
                    x2="280"
                    y2="120"
                    stroke="rgba(99,102,241,0.2)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>
              </div>

              {/* Floating badges */}
              <div className="absolute -right-4 top-12 rounded-2xl border border-white/[0.08] bg-surface-light/90 p-4 backdrop-blur-xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Project Delivered</div>
                    <div className="text-xs text-secondary">2 hours ago</div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-4 bottom-16 rounded-2xl border border-white/[0.08] bg-surface-light/90 p-4 backdrop-blur-xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6366f1"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2v4" />
                      <path d="m5 5 2.8 2.8" />
                      <path d="m19 5-2.8 2.8" />
                      <circle cx="12" cy="14" r="8" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Design System</div>
                    <div className="text-xs text-secondary">In Progress</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
