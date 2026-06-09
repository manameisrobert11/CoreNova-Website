import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const SERVICES = {
  'web-development': {
    title: 'Web Development',
    packages: [
      {
        id: 'simple-website',
        name: 'Simple Website',
        price: 'N$ 8,000',
        shortDescription:
          'A simple professional website for businesses that need a clean online presence.',
        details: [
          'One-page or simple information website',
          'Responsive design for mobile and desktop',
          'Contact section or enquiry form',
          'Clean branded layout',
        ],
      },
      {
        id: 'business-website',
        name: 'Business Website',
        price: 'N$ 10,000',
        shortDescription:
          'A multi-page business website for companies that need a stronger online presence.',
        details: [
          'Up to 5 pages',
          'Modern responsive design',
          'Home, About, Services, Contact and more',
          'Contact form integration',
        ],
      },
      {
        id: 'full-website',
        name: 'Full Website',
        price: 'N$ 12,000',
        shortDescription:
          'A complete website package for growing businesses and established brands.',
        details: [
          'Up to 10 pages',
          'Expanded content structure',
          'Custom layout approach',
          'Best for growing businesses and established brands',
        ],
      },
    ],
  },

  'web-application': {
    title: 'Web Application',
    packages: [
      {
        id: 'starter-web-app',
        name: 'Starter Web App',
        price: 'From N$ 8,000',
        shortDescription:
          'A basic custom dashboard, portal, or internal web tool.',
        details: [
          'Basic custom dashboard or portal',
          'Core interface setup',
          'Simple user flows',
          'Best for small internal tools',
        ],
      },
      {
        id: 'business-web-app',
        name: 'Business Web App',
        price: 'From N$ 10,000',
        shortDescription:
          'A business-ready web application with multiple modules and admin features.',
        details: [
          'Multiple modules or pages',
          'Authentication and user management',
          'Data handling and admin features',
          'Suitable for business operations',
        ],
      },
      {
        id: 'advanced-web-app',
        name: 'Advanced Web App',
        price: 'Custom Quote',
        shortDescription:
          'A more advanced web platform built around custom business workflows.',
        details: [
          'Complex workflows and logic',
          'API integrations',
          'Scalable architecture',
          'Built around custom business requirements',
        ],
      },
    ],
  },

  'mobile-application': {
    title: 'Mobile Application',
    packages: [
      {
        id: 'starter-mobile-app',
        name: 'Starter Mobile App',
        price: 'From N$ 10,000',
        shortDescription:
          'A starter mobile application package for MVPs and first releases.',
        details: [
          'Basic mobile app concept',
          'Core screens and flows',
          'Android-first deployment',
          'Ideal for MVPs and first releases',
        ],
      },
      {
        id: 'business-mobile-app',
        name: 'Business Mobile App',
        price: 'From N$ 15,000',
        shortDescription:
          'A more complete mobile app package for business-ready deployment.',
        details: [
          'More complete feature set',
          'Custom user interface',
          'Backend or API integration',
          'Suitable for business-ready deployment',
        ],
      },
      {
        id: 'advanced-mobile-app',
        name: 'Advanced Mobile App',
        price: 'Custom Quote',
        shortDescription:
          'An advanced mobile application package for complex digital products.',
        details: [
          'Advanced features and logic',
          'Scalable backend integration',
          'Complex user journeys',
          'Built for ambitious digital products',
        ],
      },
    ],
  },

  'custom-system': {
    title: 'Custom System',
    packages: [
      {
        id: 'basic-custom-system',
        name: 'Basic Custom System',
        price: 'From N$ 10,000',
        shortDescription:
          'A focused custom system for small business workflow needs.',
        details: [
          'Small custom workflow solution',
          'Simple admin or reporting functions',
          'Business-specific setup',
          'Suitable for focused operational needs',
        ],
      },
      {
        id: 'business-custom-system',
        name: 'Business Custom System',
        price: 'From N$ 35,000',
        shortDescription:
          'A larger system for business operations, dashboards, and data management.',
        details: [
          'Larger multi-feature system',
          'Role-based access or dashboards',
          'Database-backed functionality',
          'Designed for business efficiency',
        ],
      },
      {
        id: 'advanced-custom-system',
        name: 'Advanced Custom System',
        price: 'Custom Quote',
        shortDescription:
          'A deeply customised system with automation, integrations, and scalable architecture.',
        details: [
          'Deep customisation',
          'Automation and integrations',
          'Scalable backend architecture',
          'Built for more advanced requirements',
        ],
      },
    ],
  },
}

export default function QuoteRequest() {
  const { serviceSlug, packageId } = useParams()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const selectedService = SERVICES[serviceSlug]

  const selectedPackage = useMemo(() => {
    if (!selectedService) return null

    if (packageId === 'custom-request') {
      return {
        id: 'custom-request',
        name: `Custom ${selectedService.title} Quote`,
        price: 'Custom Quote',
        shortDescription:
          'A tailored quote based on your project goals, required features, timeline, integrations, and complexity.',
        details: [
          'Custom project requirements review',
          'Feature and scope discussion',
          'Timeline and budget guidance',
          'Recommended solution based on your needs',
        ],
      }
    }

    return selectedService.packages.find((pkg) => pkg.id === packageId)
  }, [selectedService, packageId])

  if (!selectedService || !selectedPackage) {
    return (
      <main className="container-xl pb-16 pt-[112px] md:pb-20 md:pt-[140px]">
        <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 md:rounded-3xl md:p-8">
          <h1 className="text-3xl font-bold">Package not found</h1>

          <p className="mt-4 text-white/70">
            The package you selected could not be found.
          </p>

          <Link to="/services" className="btn btn-primary mt-8 inline-flex">
            Back to Services
          </Link>
        </div>
      </main>
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    const emailEndpoint = 'https://formsubmit.co/roberthihangwapo@gmail.com'

    try {
      const response = await fetch(emailEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Failed to send quote request')
      }

      setSubmitted(true)
      form.reset()
    } catch (error) {
      console.error(error)
      alert('Something went wrong. Please try again or contact us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <section className="relative flex min-h-[52svh] items-center overflow-hidden sm:min-h-[60vh]">
        <div className="absolute inset-0 -z-10 bg-[#050505]" />
        <div className="absolute -left-24 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-white/10 blur-[130px]" />
        <div className="absolute right-[-100px] bottom-[-40px] -z-10 h-[420px] w-[420px] rounded-full bg-white/8 blur-[140px]" />
        <div className="absolute inset-0 -z-10 opacity-[0.08] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

        <div className="container-xl pb-14 pt-[112px] md:pb-16 md:pt-[130px]">
          <p className="text-sm uppercase tracking-[0.25em] text-white/60">
            Request a Quote
          </p>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
            {selectedPackage.name}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-7 text-white/80 md:text-lg md:leading-relaxed">
            Review what is included in this package and send us your project
            details. We will get back to you with a quote within one working day.
          </p>
        </div>
      </section>

      <section className="container-xl py-16 md:py-20">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:gap-8">
          <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 sm:p-8 md:rounded-3xl md:p-10">
            <p className="text-sm uppercase tracking-[0.2em] text-white/50">
              Package Details
            </p>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">What you will get</h2>

            <p className="mt-4 text-white/60 text-sm">
              Service: {selectedService.title}
            </p>

            <p className="mt-3 text-xl font-semibold">
              {selectedPackage.price}
            </p>

            <p className="mt-4 text-white/70 leading-relaxed">
              {selectedPackage.shortDescription}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {selectedPackage.details.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/75"
                >
                  <span className="mr-2 text-white">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 sm:p-8 md:rounded-3xl md:p-10">
            {!submitted ? (
              <>
                <p className="text-sm uppercase tracking-[0.2em] text-white/50">
                  Client Information
                </p>

                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Send quote request
                </h2>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <input
                    type="hidden"
                    name="_subject"
                    value={`New Quote Request: ${selectedService.title} - ${selectedPackage.name}`}
                  />

                  <input
                    type="hidden"
                    name="Selected Service"
                    value={selectedService.title}
                  />

                  <input
                    type="hidden"
                    name="Selected Package"
                    value={selectedPackage.name}
                  />

                  <input
                    type="hidden"
                    name="Package Price"
                    value={selectedPackage.price}
                  />

                  <input type="hidden" name="_captcha" value="false" />

                  <div>
                    <label className="block text-sm text-white/70 mb-2">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      name="Contact Email"
                      required
                      placeholder="client@example.com"
                      className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-white/40"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      name="Contact Number"
                      required
                      placeholder="+264 81 000 0000"
                      className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-white/40"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="Company Name"
                      required
                      placeholder="Company name"
                      className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-white/40"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">
                      Project Name
                    </label>
                    <input
                      type="text"
                      name="Project Name"
                      required
                      placeholder="Project name"
                      className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-white/40"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">
                      Special Instructions
                    </label>
                    <textarea
                      name="Special Instructions"
                      rows="5"
                      placeholder="Tell us more about what you need..."
                      className="w-full resize-none rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-white/40"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? 'Sending Request...' : 'Send Quote Request'}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 text-center sm:py-10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl text-black">
                  ✓
                </div>

                <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
                  Your quote has been sent through.
                </h2>

                <p className="mt-4 text-white/75 leading-relaxed">
                  We will get back to you with a quote within one working day.
                </p>

                <Link
                  to="/services"
                  className="mt-8 inline-flex rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Back to Services
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
