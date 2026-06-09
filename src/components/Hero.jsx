import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative overflow-hidden" data-logo-theme="dark">
      {/* Background gradient + cinematic overlay */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(111,116,124,0.75),rgba(37,40,45,0.92)_32%,rgba(14,15,18,1)_72%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/35 via-black/10 to-black/55" />
      </div>

      {/* Content container */}
      <div className="container-xl flex min-h-[100svh] flex-col items-start justify-center gap-8 pb-14 pt-[104px] sm:pb-16 md:flex-row md:items-center md:justify-between md:gap-10 md:pt-[120px]">

        {/* LEFT: Sphere (scales but stays consistent) */}
        <div
          className="
            hidden md:block shrink-0
            aspect-square
            w-[36vw] max-w-[560px] min-w-[360px]
            relative
          "
          aria-hidden="true"
        >
          <img
            src="/images/sphere.png"
            alt=""
            className="absolute inset-0 w-full h-full object-contain opacity-95 rotate-slow pointer-events-none"
          />
        </div>

        {/* RIGHT: Headline + CTA */}
        <div className="w-full min-w-0 max-w-[820px] flex-1 md:ml-8">
          <p className="mb-4 text-sm font-semibold text-white/68 md:text-base">
            Web, apps & digital systems
          </p>

          <h1 className="font-hero max-w-full text-[2.75rem] font-bold leading-[1.03] max-[380px]:text-[2.45rem] sm:max-w-3xl sm:text-6xl md:text-7xl">
            Build better
            <span className="block">digital</span>
            <span className="block text-[#f4c76f]">experiences</span>
          </h1>

          <p className="mt-5 max-w-[22rem] text-base leading-7 text-white/85 sm:max-w-2xl sm:text-lg md:text-xl md:leading-relaxed">
            We help businesses turn ideas into clean websites, useful apps, and
            reliable systems that look professional and work beautifully.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/services" className="btn btn-primary box-border w-[calc(100vw-2rem)] max-w-[22rem] justify-center sm:w-auto">
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
