import { customCakeTerms } from "@/lib/brand/viennoise";
import { MapPin, Phone, Clock } from "lucide-react";
import { usePPP } from "@/context/ppp-store";
import { brandPhone, hoursText, kitchenFor, type Brand } from "@/config/brands";

/** /contact of a franchise brand: its own phone, kitchens (address + hours) and directions. No PPP data. */
export function BrandContactPage({ brand }: { brand: Brand }) {
  const { t, lang } = usePPP();
  const phone = brandPhone(brand);
  return (
    <div className="mx-auto max-w-4xl px-4 pb-10 pt-24 sm:px-6 lg:pb-16 lg:pt-36">
      <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
        {t(`Contact ${brand.name}`, `Contactez ${brand.name}`)}
      </p>
      <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-6xl">
        {t("Talk to us", "Parlez-nous")}
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">
        {t(
          "Questions, a custom cake or a large order? Call us, or come by one of our kitchens.",
          "Une question, un gâteau sur mesure ou une grosse commande ? Appelez-nous ou passez nous voir à l’une de nos cuisines.",
        )}
      </p>
      <a
        href={`tel:${phone.e164}`}
        className="press-tap mt-5 inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-2xl uppercase leading-none text-primary-foreground focus-ppp"
      >
        <Phone className="h-5 w-5" />
        {phone.display}
      </a>

      {brand.id === "viennoise" && (
        <section
          id="custom-cakes"
          aria-labelledby="custom-title"
          className="mt-8 scroll-mt-28 rounded-xl border border-border bg-card p-5 sm:p-6"
        >
          <h2 id="custom-title" className="font-display text-2xl uppercase text-accent">
            {t("Custom cakes", "Gâteaux sur mesure")}
          </h2>
          <p className="mt-3 font-semibold">{t(customCakeTerms.en, customCakeTerms.fr)}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t(
              "When you call, have your pickup date, guest count and preferred flavour ready. Ask about the design, price and pickup location. Mention any food allergies before confirming.",
              "Avant d’appeler, notez la date de ramassage, le nombre de personnes et la saveur souhaitée. Vérifiez le décor, le prix et le lieu de ramassage. Signalez toute allergie avant de confirmer.",
            )}
          </p>
          <a
            href={`tel:${phone.e164}`}
            className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-accent underline underline-offset-4 focus-ppp"
          >
            {t("Call the bakery", "Appeler la pâtisserie")} · {phone.display}
          </a>
        </section>
      )}
      <div id="kitchens" className="mt-10 grid scroll-mt-24 gap-4 sm:grid-cols-2">
        {brand.kitchens.map(({ kitchen: id }) => {
          const k = kitchenFor(brand, id);
          const address = `${k.street}, ${k.city} (${k.region}) ${k.postalCode}`;
          return (
            <section key={id} className="border border-border bg-card p-4 sm:p-6">
              <h2 className="font-display text-2xl uppercase leading-none">
                {brand.name} · {lang === "fr" ? k.labelFr : k.labelEn}
              </h2>
              <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {address}
              </p>
              <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {hoursText(k, lang)}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`tel:${phone.e164}`}
                  className="inline-flex items-center gap-2 border border-border px-3 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors hover:border-primary focus-ppp"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  {phone.display}
                </a>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-border px-3 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors hover:border-primary focus-ppp"
                >
                  <MapPin className="h-4 w-4 text-primary" />
                  {t("Directions", "Itinéraire")}
                </a>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
