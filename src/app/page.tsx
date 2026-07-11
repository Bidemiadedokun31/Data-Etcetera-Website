import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap, Landmark, Users } from "lucide-react";
import { services, stats, industries, site } from "@/lib/site-data";
import { serviceIcons } from "@/components/icons";
import HeroGraphic from "@/components/HeroGraphic";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-hero-grid bg-sand-50 bg-[length:32px_32px]">
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-28 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="eyebrow">IT Consultancy &amp; Technical Training</p>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-teal-900 sm:text-4xl lg:text-5xl">
              {site.tagline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-600">
              {site.shortDescription}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Request a Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/training" className="btn-secondary">
                Explore IT Training
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <Landmark className="h-4 w-4 text-teal-600" /> Government &amp; County Agencies
              </span>
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4 text-teal-600" /> Private Sector
              </span>
              <span className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-teal-600" /> Individual Learners
              </span>
            </div>
          </div>

          <HeroGraphic className="mx-auto hidden w-full max-w-md lg:block" />
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-14 sm:grid-cols-3 sm:px-8 lg:grid-cols-5 lg:px-10">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-teal-700">{s.value}</p>
              <p className="mt-2 text-sm text-slate-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services overview */}
      <section className="section">
        <div className="max-w-2xl">
          <p className="eyebrow">What We Do</p>
          <h2 className="mt-3 text-3xl font-bold text-teal-900 sm:text-4xl">
            Consultancy Across the Full Technology Stack
          </h2>
          <p className="mt-4 text-slate-600">
            Data Etcetera Limited is engaged as the consulting entity for every service
            below, bringing senior, hands-on expertise to each engagement.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = serviceIcons[s.slug];
            return (
              <Link key={s.slug} href={`/services#${s.slug}`} className="card group block">
                <Icon className="h-8 w-8 text-teal-700" />
                <h3 className="mt-4 text-base font-semibold text-teal-900 group-hover:text-teal-700">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{s.short}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Visual break */}
      <section className="relative h-64 overflow-hidden border-y border-slate-200 sm:h-80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/team-office.jpg"
          alt="Data Etcetera team collaborating in a modern office"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950/50 via-teal-950/10 to-transparent" />
      </section>

      {/* Why us */}
      <section className="border-y border-slate-200 bg-sand-50">
        <div className="section grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Why Data Etcetera</p>
            <h2 className="mt-3 text-3xl font-bold text-teal-900 sm:text-4xl">
              Consultants Who Also Teach, Trainers Who Also Build
            </h2>
            <p className="mt-4 text-slate-600">
              Our team combines real-world consulting delivery with academic-grade instruction,
              so the training we deliver reflects how systems are actually built and operated
              today.
            </p>
          </div>
          <div className="space-y-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/team-huddle.jpg"
              alt="Data Etcetera consultants reviewing a project together"
              className="h-56 w-full rounded-xl border border-slate-200 object-cover"
            />
            <ul className="space-y-5">
              {[
                "Trainers with both industry and academic experience",
                "Long-standing track record delivering IT career development training for U.S. counties and Nigerian state and local governments",
                "Engagements spanning private sector, state/county/local government, and individuals",
                "Full-lifecycle capability: strategy, delivery, and workforce enablement in one partner",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-600" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <p className="eyebrow">Who We Serve</p>
        <h2 className="mt-3 text-3xl font-bold text-teal-900 sm:text-4xl">Built for Every Client Type</h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {industries.map((i) => (
            <div key={i.name} className="card">
              <h3 className="text-lg font-semibold text-teal-900">{i.name}</h3>
              <p className="mt-3 text-sm text-slate-600">{i.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="border-t border-slate-200 bg-gradient-to-r from-teal-800 to-teal-900">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-16 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready to talk strategy, delivery, or training?
            </h2>
            <p className="mt-2 text-teal-100">
              Tell us about your project or workforce development goals, and we&apos;ll follow
              up promptly.
            </p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Get in Touch
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
