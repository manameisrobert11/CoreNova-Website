import React from 'react'
import { Link } from 'react-router-dom'

export default function PortfolioCard({ item, tone = 'dark' }) {
  const lightTone = tone === 'light'
  const coverImage = item.coverImage || item.image
  const imageFitClass =
    item.coverFit === 'contain'
      ? 'object-contain bg-white p-5'
      : 'object-cover'

  return (
    <Link to={`/work/${item.slug}`} className="group block">
      <figure
        className={`relative overflow-hidden rounded-[22px] border backdrop-blur-sm transition duration-500 group-hover:-translate-y-1 md:rounded-[24px] ${
          lightTone
            ? 'border-slate-200 bg-white text-[#10192f] shadow-[0_18px_45px_rgba(15,23,42,0.08)] group-hover:border-slate-300 group-hover:shadow-[0_24px_60px_rgba(15,23,42,0.14)]'
            : 'border-white/10 bg-white/[0.045] text-white group-hover:border-white/20 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.45)]'
        }`}
      >
        <div className="relative overflow-hidden">
          <img
            src={coverImage}
            alt={item.title}
            className={`h-56 w-full transition-transform duration-700 group-hover:scale-110 sm:h-64 ${imageFitClass}`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent opacity-80" />
        </div>

        <figcaption className="relative p-5 sm:p-6">
          <h4
            className={`font-display text-lg font-semibold tracking-tight sm:text-xl ${
              lightTone ? 'text-[#10192f]' : 'text-white'
            }`}
          >
            {item.title}
          </h4>

          <p
            className={`mt-2 text-sm ${
              lightTone ? 'text-slate-600' : 'text-white/60'
            }`}
          >
            {item.tags.join(' / ')}
          </p>

          <div
            className={`mt-5 flex items-center gap-2 text-sm transition ${
              lightTone
                ? 'text-[#ff665d] group-hover:text-[#f15149]'
                : 'text-white/50 group-hover:text-white'
            }`}
          >
            <span>View project</span>
            <span className="transform transition group-hover:translate-x-1">
              -&gt;
            </span>
          </div>
        </figcaption>

        <div className="pointer-events-none absolute inset-0 rounded-[24px] border border-transparent transition duration-500 group-hover:border-white/20" />
      </figure>
    </Link>
  )
}
