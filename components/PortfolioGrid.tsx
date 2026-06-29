const projects = [
  {
    title: 'Meridian Finance',
    category: 'Fintech / Web Platform',
    description:
      'A complete digital transformation featuring a data-rich dashboard, real-time analytics, and seamless user experience for a leading financial services platform.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'PostgreSQL'],
    year: '2024',
  },
  {
    title: 'Aura Wellness',
    category: 'E-commerce / Branding',
    description:
      'Holistic wellness brand built from identity through to a custom Shopify storefront, resulting in a 280% increase in online revenue within six months.',
    tags: ['Branding', 'Shopify', 'Motion Design', 'Photography'],
    year: '2024',
  },
  {
    title: 'Vertex AI',
    category: 'SaaS / Product Design',
    description:
      'Enterprise AI platform enabling data scientists to build, train, and deploy machine learning models through an intuitive, collaborative interface.',
    tags: ['SaaS', 'Design System', 'UX Research', 'React'],
    year: '2023',
  },
  {
    title: 'Nomad Travel',
    category: 'Mobile App / UX',
    description:
      'Immersive travel planning application with AI-generated itineraries, real-time flight tracking, and social trip collaboration features.',
    tags: ['React Native', 'Node.js', 'AI Integration', 'Maps API'],
    year: '2023',
  },
  {
    title: 'Catalyst Ventures',
    category: 'Corporate / Brand Identity',
    description:
      'Complete brand system for a venture capital firm, including visual identity, digital presence, and investor communications platform.',
    tags: ['Branding', 'Web Design', 'CMS', 'Animation'],
    year: '2023',
  },
  {
    title: 'Pulse Health',
    category: 'Healthcare / Web App',
    description:
      'Patient-centric healthcare portal connecting users with providers, featuring appointment scheduling, telemedicine, and health record management.',
    tags: ['Web App', 'HIPAA Compliant', 'Video', 'Calendar'],
    year: '2022',
  },
]

export default function PortfolioGrid() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group cursor-pointer rounded-2xl border border-white/[0.06] bg-surface transition-all hover:border-white/[0.12] hover:bg-surface-light"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl bg-surface-lighter">
                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <svg
                    viewBox="0 0 400 300"
                    className="h-full w-full opacity-50 transition-all duration-500 group-hover:scale-105 group-hover:opacity-70"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient
                        id={`gridGrad${index}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="#6366f1"
                          stopOpacity={0.15 + index * 0.02}
                        />
                        <stop
                          offset="100%"
                          stopColor="#a855f7"
                          stopOpacity={0.05 + index * 0.01}
                        />
                      </linearGradient>
                      <pattern
                        id={`gridPattern${index}`}
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="rgba(99,102,241,0.1)"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="400" height="300" fill="url(#gridGrad)" />
                    <rect
                      width="400"
                      height="300"
                      fill={`url(#gridPattern${index})`}
                    />
                    <circle
                      cx={120 + (index % 3) * 40}
                      cy={100 + Math.floor(index / 3) * 40}
                      r={50 + index * 5}
                      fill="none"
                      stroke="rgba(99,102,241,0.2)"
                      strokeWidth="1"
                    />
                    <rect
                      x={200 - (index % 2) * 30}
                      y={150 + (index % 2) * 20}
                      width={60 + index * 10}
                      height={60 + index * 10}
                      rx="8"
                      fill="rgba(99,102,241,0.08)"
                      stroke="rgba(99,102,241,0.15)"
                      strokeWidth="1"
                    />
                    <line
                      x1="40"
                      y1="260"
                      x2="360"
                      y2="260"
                      stroke="rgba(99,102,241,0.1)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  </svg>
                </div>
                <div className="absolute right-4 top-4">
                  <span className="rounded-lg bg-surface/80 px-3 py-1 text-xs font-medium backdrop-blur-md text-secondary">
                    {project.year}
                  </span>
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
