import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { directors, site } from "@/lib/site-data";
import { UserRound } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.legalName}, its mission, and its leadership team.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={`About ${site.name}`}
        description="Data Etcetera Limited is the consulting entity engaged for every service and training program we deliver, combining technical delivery with hands-on workforce development."
      />

      <section className="section">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-teal-900">Our Mission</h2>
            <p className="mt-4 text-slate-600">
              {/* TODO: replace with finalized mission statement */}
              To strengthen the technical capability of the organizations and people we serve,
              through expert IT consultancy and training that is grounded in real industry
              practice, not just theory.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-teal-900">Our Approach</h2>
            <p className="mt-4 text-slate-600">
              {/* TODO: replace with finalized approach statement */}
              We pair senior consultants who deliver production systems with instructors who have
              academic teaching experience, so every engagement, whether consulting or training,
              is built on practices that hold up in the real world.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-sand-50">
        <div className="section">
          <p className="eyebrow">Leadership</p>
          <h2 className="mt-3 text-3xl font-bold text-teal-900 sm:text-4xl">Our Directorate</h2>
          <p className="mt-4 max-w-2xl text-slate-600">
            Full director bios are being finalized and will be added here. Each of our directors
            leads both service delivery and training in their respective domain.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {directors.map((d) => (
              <div key={d.name} className="card">
                {d.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={d.photo}
                    alt={d.name}
                    className="h-16 w-16 rounded-full object-cover ring-1 ring-slate-200"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sand-200 text-teal-700">
                    <UserRound className="h-8 w-8" />
                  </div>
                )}
                <h3 className="mt-5 text-lg font-semibold text-teal-900">{d.name}</h3>
                <p className="mt-1 text-sm font-medium text-terracotta-600">{d.title}</p>
                <p className="mt-4 text-sm italic text-slate-500">{d.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="rounded-xl border border-slate-200 bg-sand-50 p-10 text-center">
          <h2 className="text-2xl font-bold text-teal-900">A Trusted Government &amp; Industry Partner</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            {/* TODO: confirm final language on county/government track record */}
            For many years, our team has taken part in IT career development training
            initiatives for U.S. counties and Nigerian state and local governments, alongside
            consulting engagements across private companies and state, county, and local
            government agencies.
          </p>
        </div>
      </section>
    </>
  );
}
