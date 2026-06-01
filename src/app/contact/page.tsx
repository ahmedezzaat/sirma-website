import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Sirma — Book a Free Consultation",
  description:
    "Get in touch with Sirma to book a free digital transformation consultation for your real estate development company. We respond within 24 hours.",
  alternates: { canonical: "https://sirma.io/contact" },
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-950 to-blue-900 text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">
            Book a Free Consultation
          </h1>
          <p className="mt-5 text-blue-200 text-lg max-w-xl mx-auto">
            Tell us about your company and we&apos;ll build a custom digital
            transformation roadmap — no commitment required.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              What to expect
            </h2>
            <ul className="mt-8 space-y-6">
              {[
                {
                  step: "1",
                  title: "30-minute call",
                  desc: "We learn about your current processes, team size, and biggest operational pain points.",
                },
                {
                  step: "2",
                  title: "Custom roadmap",
                  desc: "Within 48 hours, we deliver a phased transformation roadmap tailored to your business.",
                },
                {
                  step: "3",
                  title: "No-pressure proposal",
                  desc: "If there's a fit, we'll share a detailed proposal. If not, you keep the roadmap for free.",
                },
              ].map((item) => (
                <li key={item.step} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center text-sm font-bold">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-12 p-6 bg-white rounded-2xl border border-gray-100">
              <h3 className="font-semibold text-gray-900">Prefer email?</h3>
              <p className="mt-1 text-sm text-gray-500">
                Reach us directly at{" "}
                <a
                  href="mailto:hello@sirma.io"
                  className="text-blue-700 font-medium hover:underline"
                >
                  hello@sirma.io
                </a>
                . We respond within 24 hours.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
