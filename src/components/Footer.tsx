import { FOOTER_LINKS, OS_NAME, BRAND_NAME } from "../constants";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        {/* Top Grid */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="mb-4">
              <span className="text-sm font-semibold tracking-tight text-slate-800">{OS_NAME}</span>
              <span className="text-sm font-semibold tracking-tight text-emerald-600"> / </span>
              <span className="text-sm font-semibold tracking-tight text-emerald-700">{BRAND_NAME}</span>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-slate-500">
              HEGITORA Care is a digital marketplace connecting local communities
              with trusted service providers and businesses. Part of the HEGITORA
              OS ecosystem.
            </p>
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} HEGITORA Technologies. All rights reserved.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Company
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Services
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Support
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-slate-200 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-slate-400">
              Built with care for local communities everywhere.
            </p>
            <div className="flex gap-4">
              {FOOTER_LINKS.social.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs text-slate-400 transition-colors hover:text-emerald-600"
                  aria-label={link.label}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}