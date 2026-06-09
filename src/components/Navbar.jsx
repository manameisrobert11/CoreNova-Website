// src/components/Navbar.jsx
import React, { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/contact', label: 'Book a meeting', cta: true },
]

export default function Navbar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [showNavbar, setShowNavbar] = useState(true)
  const [logoTheme, setLogoTheme] = useState('dark')
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const linkRefs = useRef([])
  const [activePill, setActivePill] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  })

  const activeIndex = NAV.findIndex((item) => {
    if (item.to === '/') return location.pathname === '/'
    return location.pathname.startsWith(item.to)
  })
  const pillIndex = hoveredIndex ?? activeIndex

  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY <= 10) {
        setShowNavbar(true)
      } else if (currentScrollY > lastScrollY) {
        setShowNavbar(false)
        setOpen(false)
      } else {
        setShowNavbar(true)
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    let frame = null

    const updateLogoTheme = () => {
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        const sampleY = Math.min(
          window.innerHeight - 1,
          window.innerWidth < 768 ? 92 : 124
        )
        const samplePoints = [
          [Math.min(window.innerWidth - 1, 96), sampleY],
          [Math.floor(window.innerWidth / 2), sampleY],
        ]
        const themedSection = samplePoints
          .map(([x, y]) =>
            document.elementFromPoint(x, y)?.closest('[data-logo-theme]')
          )
          .find(Boolean)
        const nextTheme =
          themedSection?.dataset.logoTheme === 'light' ? 'light' : 'dark'

        setLogoTheme(nextTheme)
        frame = null
      })
    }

    updateLogoTheme()
    window.addEventListener('scroll', updateLogoTheme, { passive: true })
    window.addEventListener('resize', updateLogoTheme)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateLogoTheme)
      window.removeEventListener('resize', updateLogoTheme)
    }
  }, [])

  useEffect(() => {
    const updateActivePill = () => {
      const activeLink = linkRefs.current[pillIndex]

      if (!activeLink) {
        setActivePill((current) => ({ ...current, opacity: 0 }))
        return
      }

      setActivePill({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        opacity: 1,
      })
    }

    updateActivePill()
    window.addEventListener('resize', updateActivePill)

    return () => window.removeEventListener('resize', updateActivePill)
  }, [pillIndex, location.pathname])

  const LinkItem = ({ to, label, cta, index }) => (
    <NavLink
      to={to}
      ref={(element) => {
        linkRefs.current[index] = element
      }}
      style={cta ? { color: '#10192f' } : undefined}
      onMouseEnter={() => setHoveredIndex(index)}
      onFocus={() => setHoveredIndex(index)}
      className={({ isActive }) =>
        cta
          ? `relative z-10 inline-flex items-center justify-center rounded-[18px] bg-white px-4 py-2.5 text-sm font-semibold text-[#10192f] shadow-[0_10px_24px_rgba(0,0,0,0.15)] transition hover:bg-white hover:opacity-100 ${
              isActive ? 'ring-2 ring-white/45' : ''
            }`
          : `relative z-10 inline-flex items-center rounded-[18px] px-3.5 py-2.5 text-sm font-medium transition hover:text-white hover:opacity-100 ${
              isActive ? 'text-white' : 'text-white/[0.82]'
            }`
      }
    >
      {label}
    </NavLink>
  )

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ease-in-out ${
        showNavbar
          ? 'translate-y-0 opacity-100'
          : '-translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <div className="container-xl flex h-[76px] items-center justify-between gap-3 sm:h-[84px] md:h-[96px] md:gap-4">
        <Link
          to="/"
          className="group flex min-w-0 max-w-[calc(100%-3.5rem)] items-center hover:opacity-100 md:max-w-none"
          aria-label="CoreNova Technologies home"
        >
          <img
            src={
              logoTheme === 'dark'
                ? '/images/corenova-logo-dark.png?v=wordmark'
                : '/images/corenova-logo.png?v=wordmark'
            }
            alt="CoreNova Technologies"
            className="block h-8 w-auto max-w-[168px] object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.35)] transition duration-300 max-[380px]:max-w-[150px] sm:h-10 sm:max-w-[210px] md:h-12 md:max-w-[235px] lg:h-[52px] lg:max-w-[270px]"
          />
        </Link>

        <nav
          className="liquid-nav relative hidden items-center gap-0.5 rounded-[24px] border border-white/25 bg-black/22 p-1.5 shadow-[0_18px_55px_rgba(0,0,0,0.22)] backdrop-blur-xl md:flex"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <span
            className="liquid-nav-pill"
            style={{
              width: `${activePill.width}px`,
              opacity: activePill.opacity,
              transform: `translate3d(${activePill.left}px, 0, 0)`,
            }}
          />
          {NAV.map((n, index) => (
            <LinkItem key={n.to} {...n} index={index} />
          ))}
        </nav>

        <button
          className="absolute right-4 top-4 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/60 bg-white text-[#10192f] shadow-[0_10px_24px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:h-12 sm:w-12 sm:rounded-2xl md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="container-xl md:hidden">
          <div className="rounded-[22px] border border-white/15 bg-black/72 p-2 shadow-[0_18px_55px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                style={n.cta ? { color: '#10192f' } : undefined}
                className={({ isActive }) =>
                  n.cta
                    ? 'mt-2 flex items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#10192f]'
                    : `flex items-center rounded-xl px-4 py-3 text-sm ${
                        isActive
                          ? 'bg-white/[0.12] text-white'
                          : 'text-white/[0.82] hover:bg-white/10 hover:text-white'
                      }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
