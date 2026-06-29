import Link from 'next/link'

const footerLinks = {
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Work', href: '/work' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '/contact' },
  ],
  Services: [
    { label: 'Brand Identity', href: '#' },
    { label: 'Web Design', href: '#' },
    { label: 'Development', href: '#' },
    { label: 'Product Strategy', href: '#' },
  ],
  Resources: [
    { label: 'Blog', href: '#' },
    { label: 'Case Studies', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <Link href="/" className="mb-6 inline-flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-light">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="4"
                      stroke="#6366f1"
                      strokeWidth="2"
                    />
                    <circle cx="12" cy="12" r="5" fill="#6366f1" />
                  </svg>
                </div>
                <span className="text-lg font-semibold">Nexus Studio</span>
              </Link>
              <p className="text-sm leading-relaxed text-secondary">
                A premium digital design and development studio crafting
                exceptional experiences for forward-thinking brands.
              </p>
            </div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <div className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
                  {category}
                </div>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-secondary transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 md:flex-row">
            <p className="text-sm text-muted">
              © {new Date().getFullYear()} Nexus Studio. All rights reserved.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Instagram', 'Dribbble'].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-sm text-secondary transition-colors hover:text-primary"
                  >
                    {social}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
