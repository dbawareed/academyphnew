const services = [
  {
    title: 'Brand Identity',
    description:
      'Strategic visual systems that differentiate your brand and create lasting recognition across every touchpoint.',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    ),
  },
  {
    title: 'Web Design',
    description:
      'Meticulously crafted interfaces that balance aesthetics with usability, driving engagement and conversion.',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
  },
  {
    title: 'Development',
    description:
      'Production-grade engineering with modern technologies. Performance, accessibility, and scalability built in.',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </svg>
    ),
  },
  {
    title: 'Product Strategy',
    description:
      'Research-driven product roadmaps that align user needs with business goals to maximize market impact.',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 20h20" />
        <path d="M5 20v-8l4-4 4 4 5-5 3 3v10" />
        <path d="M14 12v8" />
        <path d="M10 16v4" />
        <path d="M18 14v6" />
      </svg>
    ),
  },
]

export default function ServicesSection() {
  return (
    <section className="section-padding border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <div className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-light">
            Services
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            End-to-end digital <span className="text-gradient">excellence</span>
          </h2>
          <p className="text-lg text-secondary">
            From initial concept to final deployment, we provide every capability
            needed to bring exceptional digital products to life.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-white/[0.06] bg-surface p-8 transition-all hover:border-accent/20 hover:bg-surface-light"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-lighter text-accent-light transition-colors group-hover:bg-accent/10 group-hover:text-accent">
                {service.icon}
              </div>
              <h3 className="mb-3 text-xl font-semibold">{service.title}</h3>
              <p className="text-sm leading-relaxed text-secondary">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
