import Link from 'next/link'

const projects = [
  {
    title: 'Meridian Finance',
    category: 'Web Design & Development',
    description:
      'A complete digital transformation for a fintech leader, featuring a data-rich dashboard and seamless user experience.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    title: 'Aura Wellness',
    category: 'Brand Identity & E-commerce',
    description:
      'A holistic wellness brand built from the ground up — identity, packaging, and a custom Shopify storefront.',
    tags: ['Branding', 'Shopify', 'Motion'],
  },
  {
    title: 'Vertex AI',
    category: 'Product Design',
    description:
      'Enterprise AI platform interface enabling data scientists to build, train, and deploy models at scale.',
    tags: ['SaaS', 'Design System', 'UX Research'],
  },
]

export default function FeaturedWork() {
  return (
    <section className="section-padding border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-light">
              Featured Work
            </div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Projects that <span className="text-gradient">define us</span>
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-surface-light px-6 py-3 text-sm font-medium transition-all hover:border-white/[0.16] hover:bg-surface-lighter"
          >
            View All Projects
            <svg
              width="14"
              height="14"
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
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group cursor-pointer rounded-2xl border border-white/[0.06] bg-surface transition-all hover:border-white/[0.12] hover:bg-surface-light"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl bg-surface-lighter">
                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <svg
                    viewBox="0 0 400 300"
                    className="h-full w-full opacity-60 transition-transform duration-500 group-hover:scale-105"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id={`featGrad${index}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="#6366f1"
                          stopOpacity={0.2 + index * 0.1}
                        />
                        <stop
                          offset="100%"
                          stopColor="#a855f7"
                          stopOpacity={0.05 + index * 0.05}
                        />
                      </linearGradient>
                    </defs>
                    <rect
                      width="400"
                      height="300"
                      fill="url(#featGrad)"
                    />
                    <rect
                      x="40"
                      y="40"
                      width="320"
                      height="220"
                      rx="12"
                      fill="none"
                      stroke="rgba(99,102,241,0.2)"
                      strokeWidth="1"
                    />
                    <circle
                      cx={100 + index * 50}
                      cy="150"
                      r={40 + index * 15}
                      fill="rgba(99,102,241,0.1)"
                    />
                    <circle
                      cx={300 - index * 30}
                      cy={100 + index * 20}
                      r={30 - index * 5}
                      fill="rgba(168,85,247,0.1)"
                    />
                    <line
                      x1="40"
                      y1="260"
                      x2="360"
                      y2="260"
                      stroke="rgba(99,102,241,0.15)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <div className="mb-2 text-xs font-medium uppercase tracking-wider text-accent-light">
                  {project.category}
                </div>
                <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-accent-light">
                  {project.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-secondary">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-surface-lighter px-3 py-1 text-xs text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
