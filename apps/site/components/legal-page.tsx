import Link from "next/link";
import type { Locale } from "@/lib/content";
import {
  formatLegalDate,
  legalCopy,
  legalHref,
  legalUpdatedAt,
  richParts,
  type LegalPage as LegalPageKind,
} from "@/lib/copy/legal";
import { ConsentSettings } from "./analytics-consent";
import { Breadcrumb } from "./brand-pages";
import "@/styles/legal.css";

function Rich({ text, locale }: { text: string; locale: Locale }) {
  return richParts(text).map((part, index) => {
    if (part.type === "text") return part.text;

    const href = legalHref(part.target, locale);
    if (href.startsWith("/"))
      return (
        <Link key={index} href={href}>
          {part.label}
        </Link>
      );

    return href.startsWith("https://") ? (
      <a key={index} href={href} target="_blank" rel="noopener noreferrer">
        {part.label}
      </a>
    ) : (
      <a key={index} href={href}>
        {part.label}
      </a>
    );
  });
}

export function LegalPage({
  locale,
  page,
  cookieSettingsLabel,
}: {
  locale: Locale;
  page: LegalPageKind;
  cookieSettingsLabel: string;
}) {
  const copy = legalCopy[page][locale];

  return (
    <>
      <Breadcrumb
        locale={locale}
        label={copy.breadcrumbLabel}
        home={copy.breadcrumbHome}
        current={copy.breadcrumbCurrent}
      />
      <section
        className="brand-hero legal-hero section-pad"
        aria-labelledby="legal-title"
      >
        <p className="overline">{copy.eyebrow}</p>
        <h1 id="legal-title">{copy.title}</h1>
        <p className="brand-hero-intro">{copy.intro}</p>
        <p className="legal-updated">
          {copy.updatedLabel}{" "}
          <time dateTime={legalUpdatedAt}>{formatLegalDate(locale)}</time>
        </p>
      </section>
      <div className="legal-body section-pad">
        <nav className="legal-contents" aria-labelledby="legal-contents-title">
          <h2 id="legal-contents-title">{copy.contentsLabel}</h2>
          <ol>
            {copy.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="legal-sections">
          {copy.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
            >
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.paragraphs?.map((text) => (
                <p key={text}>
                  <Rich text={text} locale={locale} />
                </p>
              ))}
              {section.items ? (
                <ul>
                  {section.items.map((text) => (
                    <li key={text}>
                      <Rich text={text} locale={locale} />
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.closing?.map((text) => (
                <p key={text}>
                  <Rich text={text} locale={locale} />
                </p>
              ))}
              {section.id === "cookies" ? (
                <ConsentSettings>{cookieSettingsLabel}</ConsentSettings>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
