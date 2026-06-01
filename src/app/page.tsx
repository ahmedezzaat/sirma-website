import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Sirma | Digital Transformation for Real Estate Developers",
  description:
    "Sirma digitizes real estate developer companies — from CRM and sales pipelines to customer portals and analytics dashboards. Start your digital transformation today.",
  alternates: { canonical: "https://sirma.io" },
};

const services = [
  {
    id: "crm",
    icon: "📊",
    title: "CRM & Sales Pipeline",
    description:
      "Replace spreadsheets with a purpose-built CRM. Track leads, manage unit reservations, and close deals faster with full visibility across your sales team.",
  },
  {
    id: "portal",
    icon: "🏠",
    title: "Buyer & Tenant Portal",
    description:
      "Give your clients a branded self-service portal to track their unit progress, sign documents digitally, and communicate with your team — 24/7.",
  },
  {
    id: "analytics",
    icon: "📈",
    title: "Data & Analytics",
    description:
      "Centralize your project data and get real-time dashboards on sales velocity, revenue forecasts, and construction milestones.",
  },
  {
    id: "automation",
    icon: "⚙️",
    title: "Process Automation",
    description:
      "Automate contracts, payment reminders, approval workflows, and compliance checks — eliminating manual errors and saving hundreds of hours per month.",
  },
];

const stats = [
  { value: "3×", label: "Faster sales cycle" },
  { value: "80%", label: "Less manual paperwork" },
  { value: "95%", label: "Client satisfaction rate" },
  { value: "50+", label: "Projects digitized" },
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sirma",
  url: "https://sirma.io",
  description:
    "Digital transformation company specializing in digitizing real estate developer companies.",
  serviceType: "Digital Transformation",
  areaServed: "Global",
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white pt-32 pb-24 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-700/50 border border-blue-500/40 text-blue-200 text-sm font-medium mb-6">
            Proptech &amp; Digital Transformation
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto">
            The Digital Backbone for{" "}
            <span className="text-blue-300">Real Estate Developers</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Sirma transforms how real estate developers operate — digitizing
            sales, operations, and customer experience so your team can focus on
            building, not paperwork.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-xl bg-white text-blue-900 font-bold text-base hover:bg-blue-50 transition-colors shadow-lg"
            >
              Book a Free Consultation
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 rounded-xl border border-blue-400 text-white font-semibold text-base hover:bg-blue-800/50 transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-extrabold">{s.value}</div>
              <div className="mt-1 text-blue-200 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                Real estate developers are drowning in manual processes
              </h2>
              <ul className="mt-8 space-y-4">
                {[
                  "Sales tracked in Excel sheets with no real-time visibility",
                  "Buyers calling daily for progress updates",
                  "Contracts printed, signed physically, and filed in cabinets",
                  "No single source of truth for project financials",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-600">
                    <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs font-bold">
                      ✕
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 leading-tight">
                Sirma replaces chaos with clarity
              </h2>
              <ul className="mt-8 space-y-4">
                {[
                  "Unified CRM with live unit availability and sales dashboards",
                  "Buyer portal with real-time construction updates",
                  "Digital contracts with e-signature — closed in minutes",
                  "Analytics dashboard connecting sales, ops, and finance",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-600">
                    <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Everything you need to go digital
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              A complete suite of tools built specifically for real estate
              developers — not generic software adapted to fit.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s) => (
              <div
                key={s.id}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-8 hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-bold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-6 py-3 rounded-lg border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50 transition-colors"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold">How Sirma works</h2>
            <p className="mt-4 text-blue-300 max-w-xl mx-auto">
              From first call to full digital operation in 90 days.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Discovery",
                desc: "We audit your current workflows, tools, and pain points to map the full transformation roadmap.",
              },
              {
                step: "02",
                title: "Build & Integrate",
                desc: "Our team configures and builds your custom digital stack — integrated with your existing data sources.",
              },
              {
                step: "03",
                title: "Launch & Support",
                desc: "We train your team, go live, and provide ongoing support to ensure continuous improvement.",
              },
            ].map((item) => (
              <div key={item.step} className="relative pl-10 border-l-2 border-blue-700">
                <div className="text-6xl font-extrabold text-blue-800 absolute -left-5 top-0 select-none leading-none">
                  {item.step}
                </div>
                <div className="pt-1">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-blue-300 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Ready to digitize your real estate business?
          </h2>
          <p className="mt-4 text-gray-500">
            Book a free 30-minute consultation and get a custom transformation
            roadmap built for your company.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center px-10 py-4 rounded-xl bg-blue-700 text-white font-bold text-base hover:bg-blue-800 transition-colors shadow-lg"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
