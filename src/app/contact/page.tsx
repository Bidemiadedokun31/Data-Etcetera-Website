import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${site.legalName} about IT consultancy or training.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk"
        description="Whether it's a consulting engagement or a training program, tell us what you're trying to accomplish."
      />

      <section className="section grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ContactForm />
        </div>

        <div className="space-y-6">
          <div className="card">
            <Mail className="h-6 w-6 text-teal-700" />
            <h3 className="mt-3 text-sm font-semibold text-teal-900">Email</h3>
            <p className="mt-1 text-sm text-slate-600">{site.contact.email}</p>
          </div>
          <div className="card">
            <Phone className="h-6 w-6 text-teal-700" />
            <h3 className="mt-3 text-sm font-semibold text-teal-900">Phone</h3>
            <p className="mt-1 text-sm text-slate-600">{site.contact.phone}</p>
          </div>
          <div className="card">
            <MapPin className="h-6 w-6 text-teal-700" />
            <h3 className="mt-3 text-sm font-semibold text-teal-900">Address</h3>
            <p className="mt-1 text-sm text-slate-600">{site.contact.address}</p>
          </div>
        </div>
      </section>
    </>
  );
}
