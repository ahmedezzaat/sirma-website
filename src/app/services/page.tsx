import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Services — Digital Transformation for Real Estate Developers",
  description:
    "Explore Sirma's full range of digital transformation services for real estate developers: CRM, buyer portals, analytics, process automation, and more.",
  alternates: { canonical: "https://sirma.io/services" },
};

const services = [
  {
    id: "crm",
    icon: "📊",
    title: "CRM & Sales Pipeline",
    tagline: "Sell more units, faster.",
    description:
      "Sirma's real estate CRM is purpose-built for developers. Manage your entire lead-to-sale journey in one place — from initial inquiry to unit handover. Get live dashboards on available units, reservation status, payment milestones, and team performance.",
    features: [
      "Lead capture from website, portals & events",
      "Unit inventory management with real-time availability",
      "Reservation & booking workflow",
      "Payment schedule tracking",
      "Sales team leaderboards & reporting",
    ],
  },
  {
    id: "portal",
    icon: "🏠",
    title: "Buyer & Tenant Portal",
    tagline: "Your buyers deserve a better experience.",
    description:
      "Reduce inbound calls and emails by giving buyers a branded self-service portal. They can track construction progress, view their payment schedule, download documents, and communicate with your team — all from one place.",
    features: [
      "Branded buyer portal with your logo & colors",
      "Real-time construction progress updates",
      "Document center (contracts, receipts, floor plans)",
      "In-app messaging with your sales team",
      "Mobile-friendly and accessible 24/7",
    ],
  },
  {
    id: "analytics",
    icon: "📈",
    title: "Data & Analytics",
    tagline: "Make decisions with confidence.",
    description:
      "Connect your sales, operations, and finance data into a single analytics layer. Get real-time visibility into project performance, revenue forecasts, and bottlenecks — so leadership can act, not react.",
    features: [
      "Sales velocity & conversion funnel tracking",
      "Revenue recognition & forecast dashboards",
      "Construction milestone progress tracking",
      "Cross-project performance comparison",
      "Custom reports & data exports",
    ],
  },
  {
    id: "automation",
    icon: "⚙️",
    title: "Process Automation",
    tagline: "Eliminate manual work at scale.",
    description:
      "From contract generation to payment reminders and approval workflows, Sirma automates the repetitive administrative work that consumes your team's time — reducing errors and accelerating turnaround.",
    features: [
      "Automated contract generation with e-signature",
      "Payment reminder & follow-up workflows",
      "Internal approval routing (legal, finance, ops)",
      "Compliance document tracking",
      "Onboarding automation for new buyers",
    ],
  },
  {
    id: "integration",
    icon: "🔗",
    title: "System Integration",
    tagline: "Connect the tools you already use.",
    description:
      "Sirma integrates with your existing ERP, accounting software, and project management tools — so there's no rip-and-replace. We build a connected layer on top of what you have.",
    features: [
      "ERP & accounting system integration",
      "Property listing portal sync",
      "WhatsApp & email communication integration",
      "API-first architecture for custom connections",
      "Data migration from legacy systems",
    ],
  },
  {
    id: "consulting",
    icon: "🧭",
    title: "Transformation Consulting",
    tagline: "Strategy before software.",
    description:
      "Not sure where to start? Our consultants will audit your current processes, identify the highest-value opportunities for digitization, and build a phased roadmap tailored to your company's size and goals.",
    features: [
      "Current-state process audit",
      "Digital maturity assessment",
      "Prioritized transformation roadmap",
      "Change management & team training",
      "ROI modeling & business case",
    ],
  },
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Sirma Digital Transformation Services",
  itemListElement: services.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.title,
    description: s.description,
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema} />

      {/* Header */}
      <section className="bg-gradient-to-br from-blue-950 to-blue-900 text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Our Services</h1>
          <p className="mt-5 text-blue-200 text-lg max-w-2xl mx-auto">
            A complete digital transformation stack designed exclusively for
            real estate developers.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {services.map((s, i) => (
            <div
              key={s.id}
              id={s.id}
              className={`grid md:grid-cols-2 gap-12 items-start ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="text-5xl mb-4">{s.icon}</div>
                <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
                  {s.tagline}
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {s.title}
                </h2>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {s.description}
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
                >
                  Get Started
                </Link>
              </div>
              <div className={`bg-gray-50 rounded-2xl p-8 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-5">
                  What&apos;s included
                </h3>
                <ul className="space-y-3">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-gray-700 text-sm">
                      <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-700 text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-bold">Not sure which service you need?</h2>
          <p className="mt-3 text-blue-200">
            Book a free consultation and our team will build a recommendation tailored to your business.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center px-8 py-4 rounded-xl bg-white text-blue-900 font-bold hover:bg-blue-50 transition-colors"
          >
            Talk to an Expert
          </Link>
        </div>
      </section>
    </>
  );
}
