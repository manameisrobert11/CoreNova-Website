// src/pages/Contact.jsx
import React, { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'

export default function Contact() {
  const { search } = useLocation()
  const params = new URLSearchParams(search)
  const initialService = params.get('service') || ''

  const { register, handleSubmit, formState } = useForm({
    defaultValues: { service: initialService },
  })

  const onSubmit = (data) => {
    const body = encodeURIComponent(
      `Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || ''}
Company: ${data.company || ''}
Service: ${data.service}

Message:
${data.message}`
    )

    window.location.href = `mailto:roberthihangwapo@gmail.com?subject=New enquiry from ${encodeURIComponent(
      data.name
    )}&body=${body}`
  }

  const services = useMemo(
    () => [
      { value: '', label: 'Please select' },
      { value: 'webdev', label: 'Web Development' },
      { value: 'webapp', label: 'Web Application' },
      { value: 'mobile', label: 'Mobile Application' },
      { value: 'system', label: 'Custom System' },
      { value: 'unsure', label: 'I am not sure' },
    ],
    []
  )

  return (
    <main className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[#1f2024]" />
      <div className="absolute left-[-180px] top-20 -z-10 h-[420px] w-[420px] rounded-full bg-white/[0.055] blur-[140px]" />
      <div className="absolute right-[-180px] bottom-20 -z-10 h-[420px] w-[420px] rounded-full bg-white/[0.04] blur-[130px]" />

      <section className="container-xl pb-16 pt-[112px] md:pb-24 md:pt-[140px]">
        {/* Header */}
        <div className="mb-10 grid gap-6 sm:mb-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-white/45">
              Contact Us
            </p>

            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
              Let’s discuss your next digital project
            </h1>
          </div>

          <p className="max-w-2xl text-base leading-7 text-white/65 md:text-lg md:leading-relaxed lg:justify-self-end">
            Tell us what you want to build, improve, or launch. We’ll review
            your request and get back to you with the best next step.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_0.75fr] lg:gap-8">
          {/* FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-[24px] border border-white/10 bg-white/[0.035] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-sm sm:p-6 md:rounded-[28px] md:p-8"
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold md:text-3xl">
                Send us a message
              </h2>
              <p className="mt-2 text-white/60">
                Fill in your details and we’ll respond within one working day.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-white/70 mb-2">
                  Full Name
                </label>
                <input
                  {...register('name', { required: true, minLength: 2 })}
                  className="w-full rounded-2xl bg-black/25 border border-white/10 px-4 py-3 text-white outline-none transition focus:border-white/40"
                  placeholder="Your full name"
                />
                {formState.errors.name && (
                  <p className="text-red-400 text-sm mt-2">
                    Please enter your name
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm text-white/70 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  {...register('email', {
                    required: true,
                    pattern: /.+@.+\..+/,
                  })}
                  className="w-full rounded-2xl bg-black/25 border border-white/10 px-4 py-3 text-white outline-none transition focus:border-white/40"
                  placeholder="you@example.com"
                />
                {formState.errors.email && (
                  <p className="text-red-400 text-sm mt-2">
                    Provide a valid email
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm text-white/70 mb-2">
                  Contact Number
                </label>
                <input
                  {...register('phone')}
                  className="w-full rounded-2xl bg-black/25 border border-white/10 px-4 py-3 text-white outline-none transition focus:border-white/40"
                  placeholder="+264..."
                />
              </div>

              <div>
                <label className="block text-sm text-white/70 mb-2">
                  Company Name
                </label>
                <input
                  {...register('company')}
                  className="w-full rounded-2xl bg-black/25 border border-white/10 px-4 py-3 text-white outline-none transition focus:border-white/40"
                  placeholder="Your company name"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-white/70 mb-2">
                  Service Needed
                </label>
                <select
                  {...register('service')}
                  className="w-full rounded-2xl bg-black/25 border border-white/10 px-4 py-3 text-white outline-none transition focus:border-white/40"
                >
                  {services.map((s) => (
                    <option
                      key={s.value}
                      value={s.value}
                      className="bg-[#111] text-white"
                    >
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-white/70 mb-2">
                  Project Message
                </label>
                <textarea
                  rows="6"
                  {...register('message', { required: true, minLength: 5 })}
                  className="w-full resize-none rounded-2xl bg-black/25 border border-white/10 px-4 py-3 text-white outline-none transition focus:border-white/40"
                  placeholder="Tell us about your project, goals, timeline, and what you need help with..."
                />
                {formState.errors.message && (
                  <p className="text-red-400 text-sm mt-2">
                    Please add a short message
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-white/85"
            >
              Send Enquiry
            </button>
          </form>

          {/* SIDE INFO */}
          <aside className="space-y-5 sm:space-y-6">
            <div className="rounded-[24px] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm sm:p-6 md:rounded-[28px] md:p-8">
              <p className="text-sm uppercase tracking-[0.25em] text-white/45">
                Quick Chat
              </p>

              <h3 className="mt-3 font-bold text-2xl">Prefer WhatsApp?</h3>

              <p className="text-white/70 mt-3 leading-relaxed">
                Message us directly for quick questions or to start a
                conversation about your project.
              </p>

              <a
                href="https://wa.me/264812516890"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                WhatsApp Us
              </a>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm sm:p-6 md:rounded-[28px] md:p-8">
              <p className="text-sm uppercase tracking-[0.25em] text-white/45">
                Response Time
              </p>

              <h3 className="mt-3 font-bold text-2xl">
                We respond within one working day
              </h3>

              <p className="text-white/70 mt-3 leading-relaxed">
                After receiving your request, we’ll review your project and
                respond with the next steps.
              </p>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm sm:p-6 md:rounded-[28px] md:p-8">
              <p className="text-sm uppercase tracking-[0.25em] text-white/45">
                What to Include
              </p>

              <ul className="mt-4 space-y-3 text-white/70 text-sm leading-relaxed">
                <li className="flex gap-3">
                  <span className="mt-[6px] h-2 w-2 rounded-full bg-white/70 shrink-0" />
                  <span>Your business or project goal</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-[6px] h-2 w-2 rounded-full bg-white/70 shrink-0" />
                  <span>The service you are interested in</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-[6px] h-2 w-2 rounded-full bg-white/70 shrink-0" />
                  <span>Your preferred timeline or deadline</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
