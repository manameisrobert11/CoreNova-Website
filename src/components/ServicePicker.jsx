import React from 'react'
import { Link } from 'react-router-dom'

const SERVICES = [
  {
    key: 'web',
    number: '01',
    title: 'Web Development',
    desc: 'Professional business websites, landing pages, and company profiles.',
    image: '/media/services/web.png',
    video: '/media/services/web.mp4',
    to: '/services/web-development',
  },
  {
    key: 'app',
    number: '02',
    title: 'Web Application',
    desc: 'Dashboards, portals, and custom web-based business tools.',
    image: '/media/services/app.png',
    video: '/media/services/app.mp4',
    to: '/services/web-application',
  },
  {
    key: 'mobile',
    number: '03',
    title: 'Mobile Application',
    desc: 'Modern mobile apps for Android and iOS with smooth user experience.',
    image: '/media/services/mobile.png',
    video: '/media/services/mobile.mp4',
    to: '/services/mobile-application',
  },
  {
    key: 'system',
    number: '04',
    title: 'Custom System',
    desc: 'Bespoke systems, automations, integrations, and backend solutions.',
    image: '/media/services/system.png',
    video: '/media/services/system.mp4',
    to: '/services/custom-system',
  },
  {
    key: 'unsure',
    number: '05',
    title: "I'm not sure",
    desc: "Book a discovery call and we'll guide you to the right solution.",
    image: '/media/services/unsure.png',
    video: '/media/services/unsure.mp4',
    to: '/contact',
  },
]

export default function ServicePicker({ variant = 'default', tone = 'dark' }) {
  if (variant === 'catalog') {
    return (
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        {SERVICES.map((s, index) => (
          <CatalogServiceCard
            key={s.key}
            {...s}
            highlight={index === SERVICES.length - 1}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
      {SERVICES.map((s) => (
        <ServiceCard key={s.key} {...s} tone={tone} />
      ))}
    </div>
  )
}

function CatalogServiceCard({
  number,
  title,
  desc,
  image,
  video,
  to,
  highlight,
}) {
  return (
    <Link
      to={to}
      className="group grid min-h-0 gap-5 overflow-hidden rounded-[22px] bg-white p-5 text-[#10192f] shadow-[0_18px_45px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.14)] sm:p-6 md:min-h-[340px] md:grid-cols-[1fr_0.95fr] md:gap-6 md:rounded-[24px] md:p-7"
    >
      <div className="flex min-w-0 flex-col justify-between">
        <div>
          <p
            className={`text-4xl font-bold leading-none sm:text-5xl ${
              highlight ? 'text-red-100' : 'text-slate-200'
            } md:text-6xl`}
          >
            {number}
          </p>

          <h3 className="mt-5 text-xl font-bold tracking-tight text-[#10192f] sm:text-2xl md:mt-6 md:text-[1.7rem]">
            {title}
          </h3>

          <p className="mt-3 max-w-md text-[13px] leading-6 text-slate-600 sm:mt-4 sm:leading-7 md:text-sm">
            {desc}
          </p>
        </div>

        <div className="mt-6">
          <span
            className={`inline-flex w-full items-center justify-center rounded-xl border px-5 py-3 text-sm font-semibold transition sm:w-auto ${
              highlight
                ? 'border-[#ff665d] bg-[#ff665d] text-white group-hover:bg-[#f15149]'
                : 'border-[#ff665d]/45 text-[#ff665d] group-hover:border-[#ff665d] group-hover:bg-[#fff4f3]'
            }`}
          >
            Learn More
          </span>
        </div>
      </div>

      <div className="relative aspect-[4/3] min-h-[200px] overflow-hidden rounded-[18px] sm:min-h-[240px] md:aspect-auto md:min-h-full md:rounded-[22px]">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />

        {video && (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={image}
          >
            <source src={video} type="video/mp4" />
          </video>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
    </Link>
  )
}

function ServiceCard({ title, desc, image, video, to, tone }) {
  const lightTone = tone === 'light'

  return (
    <Link
      to={to}
        className={`group relative overflow-hidden rounded-[22px] border shadow-[0_8px_25px_rgba(0,0,0,0.24)] transition duration-300 hover:-translate-y-1 focus:outline-none md:rounded-[24px] ${
        lightTone
          ? 'border-slate-200 bg-white text-[#10192f] hover:border-slate-300 hover:bg-white focus:ring-2 focus:ring-slate-300'
          : 'border-white/10 bg-white/[0.055] text-white hover:border-white/20 hover:bg-white/[0.075] focus:ring-2 focus:ring-white/50'
      }`}
    >
      <div className="relative h-56 w-full sm:h-64">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] opacity-100"
          loading="lazy"
        />

        {video && (
          <video
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={image}
          >
            <source src={video} type="video/mp4" />
          </video>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />
      </div>

      <div className="p-5">
        <h4
          className={`text-lg font-semibold ${
            lightTone ? 'text-[#10192f]' : 'text-white'
          }`}
        >
          {title}
        </h4>
        <p
          className={`mt-1 text-sm ${
            lightTone ? 'text-slate-600' : 'text-white/70'
          }`}
        >
          {desc}
        </p>

        <div className="mt-5">
          <span
            className={`inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition ${
              lightTone
                ? 'border-[#ff665d]/45 text-[#ff665d] group-hover:border-[#ff665d] group-hover:bg-[#fff4f3]'
                : 'border-white/10 text-white group-hover:border-white/25 group-hover:bg-white/10'
            }`}
          >
            View Details
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-0 ring-white/0 transition-all duration-300 group-hover:ring-2 group-hover:ring-white/25" />
    </Link>
  )
}
