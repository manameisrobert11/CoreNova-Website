import React from 'react'
import { Link } from 'react-router-dom'
import ServicePicker from '../components/ServicePicker.jsx'

export default function Services() {
  return (
    <main>
      <section
        className="relative flex min-h-[100svh] items-center overflow-hidden"
        data-logo-theme="dark"
      >
        <img
          src="/images/ServiceHero.png"
          alt="Digital services background"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />

        <div className="absolute inset-0 -z-10 bg-black/35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/78 via-black/38 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/58 via-transparent to-black/15" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.035]" />

        <div className="container-xl pb-14 pt-[104px] sm:pb-16 md:pt-[120px]">
          <div className="ml-0 w-full min-w-0 max-w-2xl text-left">
            <p className="text-sm font-semibold text-white/70 md:text-base">
              Digital services
            </p>

            <h1 className="font-hero mt-4 max-w-full text-[2.15rem] font-bold leading-[1.04] max-[380px]:text-[2rem] sm:max-w-3xl sm:text-5xl md:text-7xl">
              Practical
              <span className="block">websites, apps &</span>
              <span className="block text-[#f4c76f]">systems for growth</span>
            </h1>

            <p className="mt-6 max-w-[22rem] text-base leading-7 text-white/82 sm:max-w-xl sm:leading-8 md:text-lg">
              We help you choose, design, and launch digital tools that feel
              clear to use and professional from the first visit.
            </p>

            <div className="mt-8 flex gap-4">
              <Link to="/contact" className="btn btn-primary box-border w-[calc(100vw-2rem)] max-w-[22rem] justify-center sm:w-auto">
                Book a Meeting
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-[#f7f7f7] py-16 text-[#10192f] md:py-24"
        data-logo-theme="light"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        <div className="absolute left-1/2 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white blur-[120px]" />
        <div className="absolute right-[-160px] bottom-20 -z-10 h-[420px] w-[420px] rounded-full bg-slate-200/60 blur-[130px]" />

        <div className="container-xl">
          <div className="mx-auto mb-10 max-w-4xl text-center sm:mb-14">
            <div>
              <p className="text-sm font-semibold text-[#ff665d]">
                What we offer
              </p>

              <h2 className="font-hero mx-auto mt-4 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
                Choose your service
              </h2>
            </div>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:leading-8">
              Start with a website, build a custom platform, or ask us to guide
              you. The cards below stay simple so you can move forward without
              needing technical language first.
            </p>
          </div>

          <ServicePicker tone="light" />
        </div>
      </section>

      <section
        className="bg-[#f7f7f7] pb-16 text-[#10192f] md:pb-20"
        data-logo-theme="light"
      >
        <div className="container-xl">
          <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.06)] sm:p-8 md:rounded-3xl md:p-10">
            <p className="text-sm font-semibold text-[#ff665d]">
              Why choose us
            </p>

            <h2 className="font-hero mt-3 text-2xl font-bold sm:text-3xl md:text-5xl">
              Built with quality and purpose
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-[#f7f7f7] p-6">
                <h3 className="text-lg font-semibold">Clean, modern design</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Your website should look credible, feel current, and be easy
                  for customers to understand.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#f7f7f7] p-6">
                <h3 className="text-lg font-semibold">
                  Made around your goals
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  We shape the project around what your business needs, not a
                  generic checklist.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#f7f7f7] p-6">
                <h3 className="text-lg font-semibold">Ready to grow</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  We build with room for the next step, so your digital setup can
                  keep improving over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-[#f7f7f7] pb-16 text-[#10192f] md:pb-20"
        data-logo-theme="light"
      >
        <div className="container-xl">
          <div className="rounded-[24px] border border-slate-200 bg-white p-6 text-center shadow-[0_18px_55px_rgba(15,23,42,0.06)] sm:p-8 md:rounded-3xl md:p-12">
            <h2 className="font-hero text-3xl font-bold sm:text-4xl md:text-6xl">
              Not sure what you need?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
              Book a meeting and we will help you choose the best starting point
              for your goals, timeline, and budget.
            </p>

            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#ff665d] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#f15149] hover:opacity-100 sm:w-auto"
              >
                Book a Meeting
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
