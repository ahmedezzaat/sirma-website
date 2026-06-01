import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Sirma — Our Mission & Story",
  description:
    "Learn about Sirma — the digital transformation company built to modernize real estate developers. Our mission, our values, and the team behind the work.",
  alternates: { canonical: "https://sirma.io/about" },
};

const values = [
  {
    title: "Built for Real Estate",
    description:
      "We don't sell generic software. Every solution we build is shaped by deep knowledge of how real estate developers actually work.",
  },
  {
    title: "Outcomes, Not Features",
    description:
      "We measure success by the results our clients achieve — faster sales cycles, happier buyers, and leaner operations.",
  },
  {
    title: "Partners, Not Vendors",
    description:
      "We work alongside your team as long-term partners, not one-time implementers. Your growth is our growth.",
  },
  {
    title: "Speed Without Shortcuts",
    description:
      "We move fast and deliver quickly, but never at the expense of quality, security, or sustainability.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-950 to-blue-900 text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">About Sirma</h1>
          <p className="mt-5 text-blue-200 text-lg max-w-2xl mx-auto">
            We exist to give real estate developers the digital tools they need
            to compete in a modern market.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Mission
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed text-lg">
              Real estate is one of the world&apos;s largest industries — and one of
              the least digitized. Most developers still manage their sales,
              operations, and customer relationships through disconnected
              spreadsheets, emails, and paper-based processes.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed text-lg">
              Sirma was founded to change that. We bring enterprise-grade digital
              infrastructure to real estate developers of every size — enabling
              them to sell faster, deliver better, and operate smarter.
            </p>
          </div>
          <div className="bg-blue-50 rounded-2xl p-10">
            <blockquote className="text-xl font-medium text-blue-900 italic leading-relaxed">
              &ldquo;Real estate developers build the spaces where people live and
              work. They deserve technology that matches the scale of what they
              build.&rdquo;
            </blockquote>
            <p className="mt-6 text-sm font-semibold text-blue-700">— Sirma Founding Team</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              What we stand for
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl border border-gray-100 p-8"
              >
                <h3 className="text-lg font-bold text-gray-900">{v.title}</h3>
                <p className="mt-3 text-sm text-gray-500 leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-24 bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Why real estate developers choose Sirma
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Domain expertise",
                body: "We know real estate development from the ground up — the sales cycles, the regulatory landscape, the buyer journey, and the operational complexity.",
              },
              {
                title: "Implementation speed",
                body: "Most of our clients are fully operational within 90 days. No 18-month ERP rollouts, no endless customization cycles.",
              },
              {
                title: "Ongoing partnership",
                body: "We stay with you after go-live — monitoring, optimizing, and evolving your digital stack as your business grows.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-blue-900/50 rounded-2xl p-8">
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-blue-300 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900">
            Let&apos;s build your digital future together
          </h2>
          <p className="mt-3 text-gray-500">
            Reach out and let&apos;s talk about where your company is today and where you want to go.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center px-8 py-4 rounded-xl bg-blue-700 text-white font-bold hover:bg-blue-800 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
