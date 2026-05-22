interface PageHeaderProps {
  en: string;
  ja: string;
  desc?: string;
}

export default function PageHeader({ en, ja, desc }: PageHeaderProps) {
  return (
    <section className="pt-40 pb-20 px-6 lg:px-12 text-white relative overflow-hidden">
      <img
        src="/kenroku.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-stone-900/70" />
      <div className="max-w-7xl mx-auto relative z-10">
        <p className="font-serif text-xs tracking-[0.5em] text-white/30 mb-4">{en}</p>
        <h1 className="font-serif text-4xl lg:text-6xl font-light">{ja}</h1>
        {desc && <p className="mt-6 text-sm text-white/50 max-w-lg leading-relaxed">{desc}</p>}
      </div>
    </section>
  );
}
