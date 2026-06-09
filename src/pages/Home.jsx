import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Camera,
  Clock,
  Layers3,
  MonitorCog,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react'
import Hero from '../components/Hero.jsx'
import ServicePicker from '../components/ServicePicker.jsx'
import data from '../data/portfolio.js'

const STATS = [
  ['1', 'We listen first'],
  ['2', 'You choose the pace'],
  ['3', 'We guide the launch'],
]

const SUPPORT_FEATURES = [
  {
    icon: MonitorCog,
    label: 'Device support',
  },
  {
    icon: Camera,
    label: 'Camera installs',
  },
  {
    icon: ShieldCheck,
    label: 'Security cleanup',
  },
  {
    icon: Wrench,
    label: 'Business IT help',
  },
  {
    icon: Clock,
    label: 'Coming soon',
  },
]

const WORK_CARD_STYLES = [
  'h-[330px] w-[72vw] min-w-[218px] max-w-[250px] sm:w-[250px] md:h-[390px] md:w-[285px] md:max-w-none',
  'h-[280px] w-[68vw] min-w-[205px] max-w-[235px] sm:w-[235px] md:h-[300px] md:w-[235px]',
  'h-[330px] w-[72vw] min-w-[218px] max-w-[250px] sm:w-[250px] md:h-[390px] md:w-[285px] md:max-w-none',
  'h-[280px] w-[68vw] min-w-[205px] max-w-[235px] sm:w-[235px] md:h-[300px] md:w-[235px]',
]

export default function Home() {
  const featured = data.slice(0, 6)

  return (
    <>
      <Hero />

      <main
        className="relative overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 24% 4%, rgba(74, 78, 84, 0.95) 0%, rgba(39, 42, 47, 0.98) 28%, rgba(24, 26, 30, 1) 68%, #151619 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <section
          className="relative overflow-hidden bg-[#f3f3f3] py-16 text-[#10192f] md:py-24"
          data-logo-theme="light"
        >
          <div className="container-xl">
            <div className="mb-10 text-center sm:mb-14">
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
                <Sparkles className="h-3.5 w-3.5 text-[#ff665d]" />
                Choose your solution
              </p>

              <h2 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
                Digital Services
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:leading-8">
                Start with what you need, or choose “I’m not sure” and we will
                help you figure it out. No confusing process, no pressure, just
                clear options and guidance.
              </p>

              <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
                {STATS.map(([number, label]) => (
                  <div
                    key={label}
                    className="rounded-2xl bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
                  >
                    <p className="text-xl font-extrabold text-[#10192f]">
                      {number}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <ServicePicker variant="catalog" />
          </div>
        </section>

        <section
          id="it-support-preview"
          className="relative overflow-hidden py-16 md:py-24"
          data-logo-theme="dark"
        >
          <img
            src="/images/coming soon.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />

          <div className="container-xl relative z-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/75">
                Coming Soon
              </p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-6xl">
                IT Digital Support
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/78 sm:leading-8 md:text-lg">
                Practical help for devices, setup, cameras, and everyday
                business tech.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
              {SUPPORT_FEATURES.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.label}
                    className="min-h-[150px] rounded-2xl border border-white/25 bg-white/[0.08] p-5 text-white shadow-[0_18px_40px_rgba(0,0,0,0.18)] backdrop-blur-md sm:min-h-[190px]"
                  >
                    <Icon className="h-10 w-10 stroke-[1.5] text-white/90" />
                    <p className="mt-10 text-lg font-semibold leading-snug sm:mt-16">
                      {item.label}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section
          className="relative overflow-hidden bg-[#f3f3f3] py-16 text-[#10192f] md:py-24"
          data-logo-theme="light"
        >
          <div className="container-xl">
            <h2 className="text-center text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
              <span className="text-[#ff665d]">Our</span> Work
            </h2>

            <div className="-mx-4 mt-12 flex snap-x snap-mandatory items-end gap-4 overflow-x-auto px-4 pb-5 sm:mx-0 sm:mt-16 sm:gap-6 sm:px-1 lg:justify-center lg:overflow-visible">
              {featured.map((item, index) => {
                const coverImage = item.coverImage || item.image
                const imageFitClass =
                  item.coverFit === 'contain'
                    ? 'object-contain bg-white p-4'
                    : 'object-cover'

                return (
                  <Link
                    key={item.id}
                    to={`/work/${item.slug}`}
                    className={`group relative shrink-0 snap-center overflow-hidden rounded-[18px] bg-slate-900 shadow-[0_18px_45px_rgba(15,23,42,0.14)] transition duration-300 hover:-translate-y-2 ${
                      WORK_CARD_STYLES[index % WORK_CARD_STYLES.length]
                    }`}
                  >
                    <img
                      src={coverImage}
                      alt={item.title}
                      className={`absolute inset-0 h-full w-full transition duration-500 group-hover:scale-[1.05] ${imageFitClass}`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                      <h3 className="text-lg font-bold leading-tight sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 overflow-hidden text-xs font-medium leading-5 text-white/72 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:4]">
                        {index === 0
                          ? item.overview
                          : item.tags.join(' / ')}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>

            <div className="mt-10 flex justify-center">
              <Link
                to="/work"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ff665d] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#f15149] hover:opacity-100"
              >
                View all work
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section
          className="relative overflow-hidden bg-[#f3f3f3] py-16 text-[#10192f] md:py-24"
          data-logo-theme="light"
        >
          <div className="container-xl">
            <h2 className="text-center text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
              Ready to <span className="text-[#ff665d]">move</span>
            </h2>

            <div className="mx-auto mt-10 max-w-5xl rounded-[24px] bg-white px-5 py-10 text-center shadow-[0_22px_70px_rgba(15,23,42,0.08)] sm:px-6 sm:py-12 md:mt-12 md:rounded-[28px] md:px-14 md:py-16">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#fff1ef] text-[#ff665d]">
                <Rocket className="h-5 w-5" />
              </div>

              <h3 className="mx-auto mt-7 max-w-3xl text-xl font-semibold leading-relaxed tracking-tight text-[#10192f] sm:mt-8 sm:text-2xl md:text-3xl">
                Let us build something professional that your customers can use with confidence.
              </h3>

              <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3 text-sm font-semibold text-slate-600 sm:mt-9">
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f7f7f7] px-4 py-3 sm:w-auto">
                  <ShieldCheck className="h-4 w-4 text-[#ff665d]" />
                  Reliable setup
                </span>
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f7f7f7] px-4 py-3 sm:w-auto">
                  <Layers3 className="h-4 w-4 text-[#ff665d]" />
                  Clean interface
                </span>
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f7f7f7] px-4 py-3 sm:w-auto">
                  <Workflow className="h-4 w-4 text-[#ff665d]" />
                  Practical workflow
                </span>
              </div>

              <div className="mt-10 flex justify-center">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-[#ff665d] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#f15149] hover:opacity-100 sm:w-auto"
                >
                  Book a Meeting
                </Link>
              </div>
            </div>

            <div className="mt-8 flex justify-center gap-5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#10192f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
