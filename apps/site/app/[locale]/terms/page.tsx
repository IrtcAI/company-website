import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { SiteShell } from "@/components/site-shell";
import { content } from "@/lib/content";
import { legalCopy } from "@/lib/copy/legal";
import { pageCopy } from "@/lib/copy/pages";
import {
  LocaleParams,
  localeStaticParams,
  resolveLocaleParam,
} from "@/lib/locale-params";
import { absoluteUrl, pagePath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import {
  breadcrumbs,
  graph,
  jsonLd,
  ORGANIZATION_ID,
  organization,
} from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return localeStaticParams();
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocaleParam(params);
  return pageMetadata({ locale, page: "terms", ...pageCopy.terms[locale] });
}

export default async function TermsRoute({ params }: LocaleParams) {
  const locale = await resolveLocaleParam(params);
  const copy = pageCopy.terms[locale];
  const legal = legalCopy.terms[locale];
  const path = pagePath(locale, "terms");

  const data = graph(
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl(path)}#page`,
      url: absoluteUrl(path),
      name: copy.title,
      about: { "@id": ORGANIZATION_ID },
    },
    organization(locale, copy.description),
    breadcrumbs([
      { name: legal.breadcrumbHome, path: pagePath(locale, "home") },
      { name: legal.breadcrumbCurrent, path },
    ]),
  );

  return (
    <SiteShell locale={locale} page="terms">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(data)}
      />
      <LegalPage
        locale={locale}
        page="terms"
        cookieSettingsLabel={content[locale].footer.cookies}
      />
    </SiteShell>
  );
}
