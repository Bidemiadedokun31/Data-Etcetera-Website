import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building, Landmark, User } from "lucide-react";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: `Sectors served by ${site.legalName}: private sector, government, and individuals.`,
};

const sectors = [
  {
    icon: Building,
    name: "Private Sector",
    description:
      "We work with private companies to modernize systems, adopt AI responsibly, and build stronger internal technical capability, through both consulting engagements and team training.",
    points: [
      "Systems modernization & custom development",
      "Cloud migration & DevOps enablement",
      "Team upskilling & technical training",
    ],
  },
  {
    icon: Landmark,
    name: "State, County & Local Government",
    description:
      "A trusted long-term partner to government agencies, with a track record spanning many years of IT career development training for U.S. counties and Nigerian state and local governments, alongside broader IT consultancy support.",
    points: [
      "Multi-year IT career development training across U.S. counties and Nigeria",
      "Infrastructure, cloud & cybersecurity consulting",
      "Workforce development for public-sector IT teams",
    ],
  },
  {
    icon: User,
    name: "Individuals",
    description:
      "Career-focused training for individuals entering or advancing in IT, from foundational skills through specialized, job-ready tracks.",
    points: [
      "Career-changer & entry-level tracks",
      "Specialized upskilling in AI, cloud, and data",
      "Certification-aligned preparation",
    ],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title="Built for Government, Industry, and Individuals"
        description={`${site.legalName} works across three client types, each with a tailored approach to consulting and training.`}
      />

      <section className="section space-y-16">
        {sectors.map((s, idx) => (
          <div
            key={s.name}
            className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 ${
              idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-sand-100 text-teal-700">
                <s.icon className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-teal-900">{s.name}</h2>
              <p className="mt-3 text-slate-600">{s.description}</p>
            </div>
            <ul className="space-y-3">
              {s.points.map((p) => (
                <li key={p} className="rounded-lg border border-slate-200 bg-sand-50 p-4 text-sm text-slate-700">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="border-t border-slate-200 bg-sand-50">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-16 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="text-2xl font-bold text-teal-900 sm:text-3xl">
              See how we can support your organization
            </h2>
            <p className="mt-2 text-slate-600">Reach out and let&apos;s discuss your goals.</p>
          </div>
          <Link href="/contact" className="btn-primary whitespace-nowrap">
            Contact Us
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
