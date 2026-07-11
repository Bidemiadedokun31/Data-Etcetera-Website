import Link from "next/link";
import { Linkedin, Twitter, Facebook } from "lucide-react";
import { site, services } from "@/lib/site-data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-sand-50">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-icon.svg" alt="" className="h-10 w-auto" />
              <span className="font-serif text-lg font-bold text-teal-900">{site.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {site.shortDescription}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-teal-900">Services</h4>
            <ul className="mt-4 space-y-2">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-sm text-slate-600 hover:text-teal-700"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-teal-900">Company</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/about" className="text-sm text-slate-600 hover:text-teal-700">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/training" className="text-sm text-slate-600 hover:text-teal-700">
                  IT Training
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-sm text-slate-600 hover:text-teal-700">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-600 hover:text-teal-700">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-teal-900">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>{site.contact.email}</li>
              <li>{site.contact.phone}</li>
              <li>{site.contact.address}</li>
            </ul>
            <div className="mt-4 flex gap-4">
              <a href={site.social.linkedin} aria-label="LinkedIn" className="text-slate-500 hover:text-teal-700">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href={site.social.twitter} aria-label="Twitter" className="text-slate-500 hover:text-teal-700">
                <Twitter className="h-5 w-5" />
              </a>
              <a href={site.social.facebook} aria-label="Facebook" className="text-slate-500 hover:text-teal-700">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {site.legalName}. All rights reserved.
          </p>
          <p>Site built for review. Content marked TODO is placeholder pending final sign-off.</p>
        </div>
      </div>
    </footer>
  );
}
