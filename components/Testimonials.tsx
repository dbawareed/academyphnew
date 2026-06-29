const testimonials = [
  {
    quote:
      'Nexus Studio transformed our entire digital presence. Their strategic thinking and execution are unmatched. The new platform increased our conversion rate by 340%.',
    author: 'Sarah Chen',
    role: 'CEO, Meridian Finance',
  },
  {
    quote:
      'Working with Nexus felt like gaining an in-house team. They understood our vision immediately and elevated it beyond what we imagined possible.',
    author: 'Marcus Johnson',
    role: 'Founder, Aura Wellness',
  },
  {
    quote:
      'The design system they built for us has become the backbone of our product development. Every new feature ships faster and looks better because of their foundation.',
    author: 'Elena Rodriguez',
    role: 'VP Product, Vertex AI',
  },
]

export default function Testimonials() {
  return (
    <section className="section-padding border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <div className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-light">
            Testimonials
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Trusted by <span className="text-gradient">visionary leaders</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="relative rounded-2xl border border-white/[0.06] bg-surface p-8"
            >
              <div className="mb-6 text-4xl leading-none text-accent/20">
                &ldquo;
              </div>
              <p className="mb-8 text-sm leading-relaxed text-secondary">
                {testimonial.quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-lighter text-sm font-semibold text-accent-light">
                  {testimonial.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <div className="text-sm font-semibold">{testimonial.author}</div>
                  <div className="text-xs text-secondary">{testimonial.role}</div>
                </div>
              </div>

              {/* Decorative accent */}
              <div
                className="absolute right-0 top-0 h-px w-24 bg-gradient-to-l from-accent/40 to-transparent"
              />
              <div
                className="absolute right-0 top-0 h-24 w-px bg-gradient-to-b from-accent/40 to-transparent"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
