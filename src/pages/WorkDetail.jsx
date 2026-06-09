import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import data from '../data/portfolio.js'

export default function WorkDetail() {
  const { slug } = useParams()
  const projectIndex = data.findIndex((item) => item.slug === slug)
  const project = data[projectIndex]

  if (!project) {
    return (
      <main className="bg-[#f7f7f7] pt-[104px] text-[#10192f] md:pt-[120px]">
        <section className="container-xl section">
          <h1 className="font-hero text-4xl font-bold">Project not found</h1>

          <p className="mt-3 text-slate-600">
            The page you are looking for does not exist.
          </p>

          <Link
            to="/work"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold shadow-[0_14px_35px_rgba(15,23,42,0.08)] transition hover:bg-slate-50"
            style={{ color: '#10192f' }}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Our Work
          </Link>
        </section>
      </main>
    )
  }

  const nextProject = data[(projectIndex + 1) % data.length]
  const hasLiveLink = project.link && project.link !== '#'
  const detailHeroImage = project.detailHeroImage || project.image
  const isUnderConstruction =
    project.slug === 'dorothy-kabula-foundation' ||
    project.slug === 'premium-star-graphics'

  return (
    <main className="bg-[#f7f7f7] text-[#10192f]">
      <section
        className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#111216] text-white"
        data-logo-theme="dark"
      >
        <img
          src={detailHeroImage}
          alt={project.title}
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 z-[1] bg-black/35" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/80 via-black/45 to-transparent" />
        <div className="absolute inset-0 z-[3] bg-gradient-to-t from-black/65 via-transparent to-black/20" />
        <div className="absolute inset-0 z-[4] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.04]" />

        <div className="container-xl relative z-10 pb-14 pt-[104px] sm:pb-16 md:pt-[120px]">
          <div className="max-w-3xl text-left">
            <Link
              to="/work"
              className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-white/72 transition hover:text-white hover:opacity-100 sm:mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Our Work
            </Link>

            <p className="text-sm font-semibold text-[#f4c76f]">
              {project.client} / {project.year}
            </p>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 md:text-lg md:leading-relaxed">
              {project.overview}
            </p>

            {isUnderConstruction && (
              <div className="mt-5 inline-flex rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-200">
                Still under construction - it will be updated once it is
                complete.
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              {project.scope.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-black/25 px-3.5 py-2 text-xs text-white/85 backdrop-blur-md sm:px-4 sm:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              {isUnderConstruction ? (
                <Link
                  to="/work"
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold transition hover:bg-white/85 hover:opacity-100 sm:w-auto"
                  style={{ color: '#10192f' }}
                >
                  Back to Our Work
                </Link>
              ) : (
                hasLiveLink && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold transition hover:bg-white/85 hover:opacity-100 sm:w-auto"
                    style={{ color: '#10192f' }}
                  >
                    View Live Project
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 md:py-24" data-logo-theme="light">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

        <div className="container-xl">
          <div className="mx-auto mb-10 max-w-4xl text-center sm:mb-14">
            <p className="text-sm font-semibold text-[#ff665d]">
              Project breakdown
            </p>

            <h2 className="font-hero mx-auto mt-4 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
              Built around the business behind the brand
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:leading-8">
              Each project is shaped around the client's message, customer
              journey, and practical next step.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.06)] sm:p-8 md:rounded-[28px] md:p-10">
              <p className="text-sm font-semibold text-[#ff665d]">Challenge</p>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:leading-8 md:text-lg">
                {project.challenge}
              </p>
            </article>

            <article className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.06)] sm:p-8 md:rounded-[28px] md:p-10">
              <p className="text-sm font-semibold text-[#ff665d]">Solution</p>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:leading-8 md:text-lg">
                {project.solution}
              </p>
            </article>
          </div>

          {project.highlights && (
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {project.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.05)]"
                >
                  <p className="text-sm font-semibold leading-6 text-[#10192f]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-16 md:mt-24">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-sm font-semibold text-[#ff665d]">Gallery</p>

              <h2 className="font-hero mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
                Project highlights
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:leading-8">
                A closer look at the visuals, interface elements, and final
                presentation of this project.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((img, index) => (
                <div
                  key={`${img}-${index}`}
                  className="group overflow-hidden rounded-[24px] border border-slate-200 bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.08)] md:rounded-[28px]"
                >
                  <img
                    src={img}
                    alt={`${project.title} ${index + 1}`}
                    className="h-56 w-full rounded-[20px] object-cover transition-transform duration-700 group-hover:scale-105 sm:h-72"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,0.06)] md:mt-24 md:rounded-[28px] md:p-10">
            <p className="text-sm font-semibold text-[#ff665d]">
              Next Project
            </p>

            <Link
              to={`/work/${nextProject.slug}`}
              className="group mt-4 inline-flex max-w-full flex-wrap items-center gap-3 text-2xl font-bold transition md:text-4xl"
              style={{ color: '#10192f' }}
            >
              {nextProject.title}
              <ArrowRight className="h-6 w-6 transition group-hover:translate-x-1 md:h-8 md:w-8" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
