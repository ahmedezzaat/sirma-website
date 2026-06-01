import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <span className="text-2xl font-bold text-white">Sirma</span>
          <p className="mt-3 text-sm leading-relaxed max-w-xs">
            Digital transformation partner for real estate developers. We
            modernize your operations so you can sell faster, serve better, and
            scale smarter.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Company
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Services
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services#crm" className="hover:text-white transition-colors">CRM & Sales Pipeline</Link></li>
            <li><Link href="/services#portal" className="hover:text-white transition-colors">Customer Portal</Link></li>
            <li><Link href="/services#analytics" className="hover:text-white transition-colors">Data & Analytics</Link></li>
            <li><Link href="/services#automation" className="hover:text-white transition-colors">Process Automation</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Sirma. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
