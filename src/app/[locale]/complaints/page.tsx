import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Legal" });
  return { title: `${t("complaintsTitle")} - PlaySupport` };
}

export default async function ComplaintsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Legal" });

  return (
    <section className="min-h-screen bg-slate-900 px-4 pb-16 pt-32 text-white">
      <div className="mx-auto max-w-2xl space-y-8">
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">{t("complaintsTitle")}</h1>
          <p>{t("complaintsIntro")}</p>
          <address className="not-italic">
            PlaySupport<br />
            Gradišće 9 C<br />
            Zagreb, Croatia<br />
            <a className="underline underline-offset-4" href="mailto:playsuppminis@gmail.com">
              playsuppminis@gmail.com
            </a>
          </address>
          <p>{t("complaintsResponse")}</p>
        </div>

        <div lang="hr" className="space-y-4 border-t border-slate-700 pt-6">
          <h2 className="text-xl font-semibold">Pisani prigovor potrošača</h2>
          <p>
            Pisani prigovor možete poslati e-poštom ili poštom na gore navedenu adresu.
            Primitak ćemo potvrditi bez odgađanja, a na prigovor odgovoriti pisanim putem
            u roku od 15 dana od primitka, uz očitovanje prihvaćamo li njegovu osnovanost.
            Evidenciju pisanih prigovora čuvamo godinu dana od primitka.
          </p>
        </div>
      </div>
    </section>
  );
}
