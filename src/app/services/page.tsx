import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import { services, site } from "@/lib/site-data";
import { serviceIcons } from "@/components/icons";

export const metadata: Metadata = {
  title: "IT Consultancy Services",
  description: `IT consultancy services offered by ${site.legalName} across software development, AI, data, cloud, and infrastructure.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="IT Consultancy Services"
        title="Consultancy Across the Full Technology Stack"
        description={`${site.legalName} is engaged as the consulting entity for every service listed below.`}
      />

      <section className="section">
        <div className="space-y-16">
          {services.map((s, idx) => {
            const Icon = serviceIcons[s.slug];
            return (
              <div
                key={s.slug}
                id={s.slug}
                className="scroll-mt-24 grid grid-cols-1 gap-8 border-b border-slate-200 pb-16 last:border-0 lg:grid-cols-3"
              >
                <div className="lg:col-span-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-sand-100 text-teal-700">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-teal-900">
                    {String(idx + 1).padStart(2, "0")}. {s.name}
                  </h2>
                  <p className="mt-3 text-slate-600">{s.description}</p>
                </div>
                <div className="lg:col-span-2">
                  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 rounded-lg border border-slate-200 bg-sand-50 p-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-600" />
                        <span className="text-sm text-slate-700">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-sand-50">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-16 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="text-2xl font-bold text-teal-900 sm:text-3xl">
              Not sure which service fits your need?
            </h2>
            <p className="mt-2 text-slate-600">
              Tell us about your challenge and we&apos;ll recommend the right engagement model.
            </p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Talk to a Consultant
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
