export function PageShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-gradient" />
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent-500/30 blur-3xl" />
        <div className="container relative pt-16 pb-10 md:pt-24 md:pb-14">
          <div className="max-w-3xl">
            {eyebrow && (
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent-400 mb-2">
                {eyebrow}
              </span>
            )}
            <h1 className="heading text-4xl md:text-5xl text-white leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 text-lg text-white/80 max-w-2xl">{subtitle}</p>
            )}
          </div>
        </div>
      </section>
      <section className="container py-12 md:py-16">{children}</section>
    </>
  );
}
