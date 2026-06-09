import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'

const companyLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Our Work' },
  { to: '/contact', label: 'Book a Meeting' },
]

const serviceLinks = [
  { to: '/services/web-development', label: 'Web Development' },
  { to: '/services/web-application', label: 'Web Application' },
  { to: '/services/mobile-application', label: 'Mobile Application' },
  { to: '/services/custom-system', label: 'Custom Systems' },
]

const highlights = [
  'Responsive, mobile-first builds',
  'Clean UI design and modern UX',
  'Launch support and clear communication',
]

const FooterLink = ({ to, children }) => (
  <Link
    to={to}
    className="group inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white hover:opacity-100"
  >
    <span>{children}</span>
    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-70" />
  </Link>
)

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#161719]/95">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      <div className="absolute left-[-160px] top-12 h-[320px] w-[320px] rounded-full bg-white/[0.045] blur-[110px]" />
      <div className="absolute right-[-180px] bottom-0 h-[360px] w-[360px] rounded-full bg-white/[0.035] blur-[120px]" />

      <div className="container-xl relative py-12 md:py-16">
        <div className="grid gap-9 md:gap-10 lg:grid-cols-[1.25fr_0.75fr_0.75fr_0.95fr]">
          <div className="max-w-md">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/images/corenova-logo-dark.png?v=wordmark"
                alt="CoreNova Technologies"
                className="h-10 w-auto max-w-[220px] object-contain sm:h-12 sm:max-w-[260px] md:h-14 md:max-w-[280px]"
              />
            </Link>

            <p className="mt-4 text-sm leading-7 text-white/65">
              High-definition web, app, and custom system development for
              businesses that need a polished digital presence and reliable
              tools to grow.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/85 hover:opacity-100 sm:w-auto"
                style={{ color: '#10192f' }}
              >
                Start a Project
              </Link>
              <a
                href="https://wa.me/264812516890"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 hover:opacity-100 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">
              Company
            </p>
            <nav className="mt-5 flex flex-col gap-3">
              {companyLinks.map((link) => (
                <FooterLink key={link.to} to={link.to}>
                  {link.label}
                </FooterLink>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">
              Services
            </p>
            <nav className="mt-5 flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <FooterLink key={link.to} to={link.to}>
                  {link.label}
                </FooterLink>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/40">
              Get in Touch
            </p>

            <div className="mt-5 space-y-4 text-sm text-white/65">
              <a
                href="mailto:roberthihangwapo@gmail.com"
                className="flex items-start gap-3 transition hover:text-white hover:opacity-100"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />
                <span>roberthihangwapo@gmail.com</span>
              </a>
              <a
                href="tel:+264812516890"
                className="flex items-start gap-3 transition hover:text-white hover:opacity-100"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />
                <span>+264 81 251 6890</span>
              </a>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/45" />
                <span>Based in Namibia, serving clients remotely.</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 border-y border-white/10 py-6 md:mt-12 md:grid-cols-3 md:gap-5">
          {highlights.map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm text-white/70">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white/45" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-6 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <p>Copyright {currentYear} CoreNova Technologies. All rights reserved.</p>
          <p>Websites, apps, systems, and digital product support.</p>
        </div>
      </div>
    </footer>
  )
}
