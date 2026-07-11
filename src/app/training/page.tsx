import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Building2, GraduationCap } from "lucide-react";
import PageHero from "@/components/PageHero";
import { trainingPrograms, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "IT Training",
  description: `IT training programs offered by ${site.legalName} for government, corporate teams, and individuals.`,
};

const formats = [
  {
    icon: Building2,
    title: "Corporate & Government Cohorts",
    description:
      "Instructor-led training delivered for agencies and organizations, including long-standing IT career development programs for U.S. counties and Nigerian state and local governments.",
  },
  {
    icon: GraduationCap,
    title: "Individual & Career-Changer Tracks",
    description:
      "Structured learning paths for individuals building new technical careers or upskilling into a specialized domain.",
  },
  {
    icon: Award,
    title: "Certification Preparation",
    description:
      "Targeted preparation aligned to industry-recognized certifications across cloud, security, and data platforms.",
  },
];

export default function TrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="IT Training"
        title="Technical Training Built on Real-World Practice"
        description="Our trainers bring both industry and academic experience, delivering IT training that mirrors how systems are actually built and operated."
      />

      <section className="section">
        <p className="eyebrow">Track Record</p>
        <h2 className="mt-3 text-3xl font-bold text-teal-900 sm:text-4xl">
          A Long-Standing Government Training Partner
        </h2>
        <p className="mt-4 max-w-3xl text-slate-600">
          {/* TODO: confirm exact counties/programs for case-study detail */}
          {site.legalName} has taken part in IT career development training initiatives for
          numerous U.S. counties and Nigerian state and local governments over many years,
          helping build technical talent pipelines within government while also delivering
          training for private sector teams and individual learners.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {formats.map((f) => (
            <div key={f.title} className="card">
              <f.icon className="h-8 w-8 text-teal-700" />
              <h3 className="mt-4 text-base font-semibold text-teal-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-sand-50">
        <div className="section">
          <p className="eyebrow">Curriculum Areas</p>
          <h2 className="mt-3 text-3xl font-bold text-teal-900 sm:text-4xl">
            Training Aligned to Our Consulting Domains
          </h2>
          <p className="mt-4 max-w-2xl text-slate-600">
            Each track maps to the same technical domains we consult in, so training stays
            current with how the work is actually done.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trainingPrograms.map((t) => (
              <div key={t.name} className="rounded-xl border border-slate-200 bg-white p-6">
                <BookOpen className="h-6 w-6 text-teal-700" />
                <h3 className="mt-3 text-base font-semibold text-teal-900">{t.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-16 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="text-2xl font-bold text-teal-900 sm:text-3xl">
              Planning a training program for your team or agency?
            </h2>
            <p className="mt-2 text-slate-600">
              Share your goals and cohort size, and we&apos;ll help design the right curriculum.
            </p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Discuss Training Needs
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
