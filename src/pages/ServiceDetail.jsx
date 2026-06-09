import React from 'react'
import { Link, useParams } from 'react-router-dom'

const SERVICES = {
  'web-development': {
    title: 'Web Development',
    image: '/media/services/web.png',
    intro:
      'We design and develop professional websites that help businesses build trust, communicate clearly, and convert visitors into customers. Whether you need a simple online presence or a full company website, we create modern, responsive websites tailored to your brand.',
    packages: [
      {
        id: 'simple-website',
        name: 'Simple Website',
        price: 'N$ 8,000',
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
    image: '/media/services/app.png',
    intro:
      'We build powerful web-based platforms such as dashboards, portals, booking systems, admin panels, and internal tools. These solutions are ideal for businesses that need interactive functionality beyond a standard website.',
    packages: [
      {
        id: 'starter-web-app',
        name: 'Starter Web App',
        price: 'From N$ 8,000',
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
    image: '/media/services/mobile.png',
    intro:
      'We create modern mobile applications for Android and iOS, built for performance, usability, and growth. From customer-facing apps to internal tools, we help businesses bring their ideas to mobile devices with clean design and practical functionality.',
    packages: [
      {
        id: 'starter-mobile-app',
        name: 'Starter Mobile App',
        price: 'From N$ 10,000',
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
    image: '/media/services/system.png',
    intro:
      'We build tailored digital systems for businesses that need automation, efficiency, and better workflows. This includes stock systems, internal management platforms, reporting tools, and custom process-driven software.',
    packages: [
      {
        id: 'basic-custom-system',
        name: 'Basic Custom System',
        price: 'From N$ 10,000',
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

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = SERVICES[slug]

  if (!service) {
    return (
      <main className="pt-[104px] md:pt-[120px]">
        <section className="container-xl section">
          <h1 className="text-4xl font-bold">Service not found</h1>
          <p className="mt-4 text-white/70">
            The service you are looking for does not exist.
          </p>
          <div className="mt-6">
            <Link to="/services" className="btn btn-primary">
              Back to Services
            </Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[100svh] overflow-hidden" data-logo-theme="dark">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/58 to-black/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />

        <div className="relative z-10 flex min-h-[100svh] items-end">
          <div className="container-xl w-full pb-14 pt-[104px] sm:pb-16 md:pb-20 md:pt-[120px]">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">
                Service
              </p>

              <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
                {service.title}
              </h1>

              <p className="mt-5 text-base leading-7 text-white/80 md:text-lg md:leading-relaxed">
                {service.intro}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#packages" className="btn btn-primary w-full justify-center sm:w-auto">
                  View Packages
                </a>

                <Link to="/services" className="btn btn-secondary w-full justify-center sm:w-auto">
                  Back to Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="container-xl scroll-mt-24 py-16 md:py-20">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">Packages & Pricing</h2>
          <p className="mt-3 text-white/70 max-w-2xl">
            Choose the package that best fits your goals. Final pricing may vary
            depending on features, timeline, integrations, and content scope.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {service.packages.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
            >
              <div className="flex-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <h2 className="text-xl font-semibold">{pkg.name}</h2>
                  <span className="text-sm font-semibold text-white/85 sm:shrink-0 sm:whitespace-nowrap md:text-base">
                    {pkg.price}
                  </span>
                </div>

                <ul className="mt-5 space-y-3 text-white/70 text-sm leading-relaxed">
                  {pkg.details.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[6px] h-2 w-2 rounded-full bg-white/70 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={`/quote/${slug}/custom-request`}
                style={{ color: '#000000' }}
                className="quote-btn relative z-10 mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold transition hover:bg-white/85"
              >
                Request a Custom Quote
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[24px] border border-white/10 bg-white/[0.03] p-6 text-center sm:p-8 md:rounded-3xl md:p-10">
          <h3 className="text-2xl font-bold md:text-3xl">
            Need something custom?
          </h3>
          <p className="mt-3 text-white/75 max-w-2xl mx-auto">
            Some projects need a more tailored quote depending on features,
            integrations, timelines, and complexity.
          </p>

          <div className="mt-6">
            <Link
              to={`/quote/${slug}/custom-request`}
              className="btn btn-primary w-full justify-center sm:w-auto"
            >
              Request a Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
