import React from 'react'
import { Link } from 'react-router-dom'
import PortfolioCard from '../components/PortfolioCard.jsx'
import data from '../data/portfolio.js'

export default function Work() {
  return (
    <main>
      <section
        className="relative flex min-h-[100svh] items-center overflow-hidden"
        data-logo-theme="dark"
      >
        <img
          src="/images/WorkHero.png"
          alt="Our work background"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />

        <div className="absolute inset-0 -z-10 bg-black/35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/78 via-black/38 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/58 via-transparent to-black/15" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.035]" />

        <div className="container-xl pb-14 pt-[104px] sm:pb-16 md:pt-[120px]">
          <div className="ml-0 w-full min-w-0 max-w-2xl text-left">
            <p className="text-sm font-semibold text-white/70 md:text-base">
              Our work
            </p>

            <h1 className="font-hero mt-4 max-w-full text-[2.2rem] font-bold leading-[1.04] max-[380px]:text-[2rem] sm:max-w-3xl sm:text-5xl md:text-7xl">
              Digital work
              <span className="block">built to feel</span>
              <span className="block text-[#f4c76f]">clear and</span>
              <span className="block text-[#f4c76f]">polished</span>
            </h1>

            <p className="mt-6 max-w-[22rem] text-base leading-7 text-white/82 sm:max-w-xl sm:leading-8 md:text-lg">
              Explore recent websites, platforms, and digital experiences made
              to help businesses look credible and easier to use.
            </p>

            <div className="mt-8 flex gap-4">
              <a href="#projects" className="btn btn-primary box-border w-[calc(100vw-2rem)] max-w-[22rem] justify-center sm:w-auto">
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="relative overflow-hidden bg-[#f7f7f7] py-16 text-[#10192f] md:py-24"
        data-logo-theme="light"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        <div className="absolute left-1/2 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white blur-[120px]" />
        <div className="absolute right-[-160px] bottom-20 -z-10 h-[420px] w-[420px] rounded-full bg-slate-200/60 blur-[130px]" />

        <div className="container-xl">
          <div className="mx-auto mb-10 max-w-4xl text-center sm:mb-14">
            <p className="text-sm font-semibold text-[#ff665d]">
              Selected projects
            </p>

            <h2 className="font-hero mx-auto mt-4 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
              Recent work
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:leading-8">
              A closer look at projects shaped for better presentation, clearer
              navigation, and practical customer experiences.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.map((item) => (
              <PortfolioCard item={item} key={item.id} tone="light" />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
