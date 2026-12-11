import { ArrowRight, ArrowUpRight, ShoppingBag } from "lucide-react";
import { brandPhone, getBrand } from "@/config/brands";
import { surpriseBags } from "@/lib/brand/viennoise";

export function ViennoiseOffer({ lang }: { lang: "fr" | "en" }) {
  const copy = surpriseBags[lang];
  const phone = brandPhone(getBrand("viennoise"));
  return (
    <article className="mx-auto max-w-5xl px-5 pb-14 pt-24 sm:px-8 lg:pt-40">
      <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent">
        <ShoppingBag aria-hidden="true" className="h-5 w-5" />
        {copy.label}
      </p>
      <h1 className="mt-3 font-display text-5xl uppercase leading-none sm:text-7xl">
        Too Good To Go
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">{copy.intro}</p>
      <div className="mt-8 grid items-start gap-8 md:grid-cols-[1.2fr_1fr]">
        <ol className="space-y-5">
          {copy.steps.map((step, i) => (
            <li key={i} className="flex gap-4 leading-relaxed">
              <span
                aria-hidden="true"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent font-bold text-accent-foreground"
              >
                {i + 1}
              </span>
              <p className="pt-0.5">{step}</p>
            </li>
          ))}
        </ol>
        <section
          aria-labelledby="app-links"
          className="rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <h2 id="app-links" className="text-lg font-semibold">
            {copy.download}
          </h2>
          <div className="mt-4 grid gap-3">
            {(
              [
                ["App Store", copy.apple],
                ["Google Play", copy.google],
              ] as const
            ).map(([name, href]) => (
              <a
                key={name}
                href={href}
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground hover:underline focus-ppp"
              >
                {name}
                <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
              </a>
            ))}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{copy.note}</p>
          <p className="mt-4 text-sm">
            {copy.question}{" "}
            <a
              href={`tel:${phone.e164}`}
              className="whitespace-nowrap font-semibold text-accent underline underline-offset-4 focus-ppp"
            >
              {phone.display}
            </a>
          </p>
        </section>
      </div>
      <a
        href="/menu"
        className="mt-8 inline-flex items-center gap-2 py-2 font-semibold text-accent hover:underline focus-ppp"
      >
        {copy.menu}
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </a>
    </article>
  );
}
