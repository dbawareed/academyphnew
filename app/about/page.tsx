import PageHeader from '@/components/PageHeader'

const stats = [
  { number: '120+', label: 'Projects Delivered' },
  { number: '8+', label: 'Years of Experience' },
  { number: '45+', label: 'Team Members' },
  { number: '99%', label: 'Client Satisfaction' },
]

const values = [
  {
    title: 'Craftsmanship',
    description:
      'We treat every pixel and line of code as a deliberate choice. Excellence is not an afterthought — it is the foundation.',
  },
  {
    title: 'Collaboration',
    description:
      'The best work emerges from close partnerships. We embed ourselves in your vision to build something truly shared.',
  },
  {
    title: 'Innovation',
    description:
      'We constantly explore emerging technologies and design patterns to keep our clients ahead of the curve.',
  },
  {
    title: 'Integrity',
    description:
      'Transparency, honesty, and accountability guide every engagement. We say what we mean and deliver what we promise.',
  },
]

export const metadata = {
  title: 'About',
}

export default function AboutPage() {
  return (
    <div className="pt-24">
      <PageHeader
        title="About Nexus Studio"
        subtitle="We are a collective of designers, developers, and strategists united by a single obsession: building digital experiences that matter."
      />

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-8 text-center hover-lift"
              >
                <div className="mb-2 text-4xl font-bold text-gradient">
                  {stat.number}
                </div>
                <div className="text-sm tracking-wide text-secondary uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-white/[0.06]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Our Values
            </h2>
            <p className="text-lg text-secondary">
              The principles that shape every decision we make and every product we build.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="border-gradient rounded-2xl p-8 transition-colors hover:bg-surface-light"
              >
                <h3 className="mb-3 text-xl font-semibold">{value.title}</h3>
                <p className="leading-relaxed text-secondary">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-white/[0.06]">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
                A studio built for the{' '}
                <span className="text-gradient">modern web</span>
              </h2>
              <div className="space-y-4 text-secondary">
                <p>
                  Founded in 2016, Nexus Studio began as a small team of designers
                  who believed the web could be more beautiful, more performant, and
                  more human.
                </p>
                <p>
                  Today, we are a full-service digital studio with a global client
                  roster spanning technology, finance, fashion, and entertainment. Yet
                  our mission remains unchanged: craft work that stands the test of time.
                </p>
                <p>
                  We do not chase trends. We build systems — design systems, code
                  systems, brand systems — that scale with your ambition.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-surface-light p-8">
                <svg
                  viewBox="0 0 400 400"
                  className="h-full w-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="aboutGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="50"
                    y="50"
                    width="300"
                    height="300"
                    rx="24"
                    fill="url(#aboutGrad)"
                    stroke="rgba(99,102,241,0.2)"
                    strokeWidth="1"
                  />
                  <circle cx="200" cy="200" r="80" fill="rgba(99,102,241,0.15)" />
                  <circle cx="200" cy="200" r="40" fill="rgba(99,102,241,0.3)" />
                  <rect
                    x="170"
                    y="100"
                    width="60"
                    height="200"
                    rx="8"
                    fill="rgba(99,102,241,0.1)"
                  />
                  <rect
                    x="100"
                    y="170"
                    width="200"
                    height="60"
                    rx="8"
                    fill="rgba(99,102,241,0.1)"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
