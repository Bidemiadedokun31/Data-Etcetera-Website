export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="border-b border-slate-200 bg-hero-grid bg-sand-50 bg-[length:32px_32px]">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-teal-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">{description}</p>
      </div>
    </div>
  );
}
