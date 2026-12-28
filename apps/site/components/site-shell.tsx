import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { ArrowUp, BriefcaseBusiness, Clock3, Mail, MapPin } from "lucide-react";
import { content, Locale } from "@/lib/content";
import { addressLines, company, openingHours } from "@/lib/company";
import { Page, pageAlternates, pagePath, sectionPath } from "@/lib/routes";
import { services } from "@/lib/services";
import { ConsentSettings } from "./analytics-consent";
import { SiteHeader } from "./site-header";
import { BackToTop, IrisButton, ShellProvider } from "./shell-provider";

export { IrisButton, useShell } from "./shell-provider";

export function SiteShell({
  locale,
  page,
  alternates,
  affiliateUrl,
  children,
}: {
  locale: Locale;
  children: ReactNode;
} & (
  | { page: Page; alternates?: Record<Locale, string>; affiliateUrl?: never }
  | {
      page: "affiliate";
      alternates: Record<Locale, string>;
      affiliateUrl: string;
    }
)) {
  const copy = content[locale];

  const home = pagePath(locale, "home");
  const contact = affiliateUrl ?? pagePath(locale, "contact");
  const servicesIndex = pagePath(locale, "services");
  const hours = openingHours(locale);
  const serviceLinks = services.map((service) => ({
    title: service.copy[locale].title,
    summary: service.copy[locale].shortSummary,
    icon: service.icon,
    href: pagePath(locale, "services", service.copy[locale].slug),
  }));
  const companyLinks = [
    { label: copy.footer.links[0], href: pagePath(locale, "about") },
    { label: copy.footer.links[4], href: pagePath(locale, "culture") },
    { label: copy.footer.links[5], href: pagePath(locale, "mission") },
    { label: copy.footer.links[6], href: pagePath(locale, "vision") },
    { label: copy.footer.links[1], href: pagePath(locale, "founder") },
    { label: copy.footer.links[2], href: contact },
  ];

  return (
    <ShellProvider
      locale={locale}
      showLauncher={page !== "affiliate"}
      launcherLabel={copy.iris.launcher}
      consent={{
        ...copy.footer.consent,
        policyHref: `${pagePath(locale, "privacy")}#cookies`,
      }}
      toastLabels={copy.toast}
      accessibilityLabels={copy.accessibility}
      irisLabels={{ ...copy.iris, privacyHref: pagePath(locale, "privacy") }}
      contactSending={copy.contact.sending}
    >
      <a href="#conteudo" className="skip-link">
        {copy.skip}
      </a>
      <SiteHeader
        locale={locale}
        page={page}
        home={home}
        contact={contact}
        languages={
          page === "affiliate"
            ? alternates
            : (alternates ?? pageAlternates(page))
        }
        nav={[
          {
            label: copy.nav[0],
            href: sectionPath(locale, "servicos"),
            page: "services",
            section: "servicos",
          },
          {
            label: copy.nav[1],
            href: pagePath(locale, "about"),
            page: "about",
          },
        ]}
        servicesMenu={{
          items: serviceLinks,
          allHref: servicesIndex,
          allLabel: copy.solutions.allServices,
          toggleLabel: copy.navServicesToggle,
        }}
        labels={{
          home: copy.home,
          menu: copy.menu,
          close: copy.menuClose,
          language: copy.language,
          theme: copy.theme,
          themes: copy.themes,
          talk: affiliateUrl ? "Open Whop" : copy.talk,
        }}
      />
      <main id="conteudo" data-page={page} tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        {affiliateUrl ? (
          <div className="footer-top">
            <a href={affiliateUrl} className="footer-invitation">
              Find IRTC <span>on Whop</span>
            </a>
          </div>
        ) : (
          <>
            <div className="footer-top">
              <Link href={contact} className="footer-invitation">
                {copy.footer.title}
                <br />
                <span>{copy.footer.accent}</span>
              </Link>
            </div>
            <div className="footer-columns">
              <nav className="footer-column" aria-labelledby="footer-services">
                <h2 id="footer-services">{copy.footer.services}</h2>
                <ul>
                  {services.map((service) => (
                    <li key={service.id}>
                      <Link
                        href={pagePath(
                          locale,
                          "services",
                          service.copy[locale].slug,
                        )}
                        prefetch={false}
                      >
                        {service.copy[locale].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav className="footer-column" aria-labelledby="footer-company">
                <h2 id="footer-company">{copy.footer.company}</h2>
                <ul>
                  {companyLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <IrisButton>{copy.footer.links[3]}</IrisButton>
                  </li>
                </ul>
              </nav>
              <div className="footer-column">
                <h2>{copy.footer.contact}</h2>
                <ul className="footer-details">
                  <li>
                    <Mail aria-hidden="true" />
                    <a href={`mailto:${company.email}`}>{company.email}</a>
                  </li>
                  <li>
                    <MapPin aria-hidden="true" />
                    <address>
                      <span className="sr-only">{copy.footer.address}: </span>
                      {addressLines(locale).map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </address>
                  </li>
                  <li>
                    <Clock3 aria-hidden="true" />
                    <p>
                      <span className="sr-only">{copy.footer.hours}: </span>
                      <span>{hours.weekdays}</span>
                      <span>{hours.weekend}</span>
                    </p>
                  </li>
                </ul>
              </div>
              <div className="footer-column">
                <h2>{copy.footer.socials}</h2>
                <ul className="footer-details">
                  {company.socials.map((social) => (
                    <li key={social.name}>
                      <BriefcaseBusiness aria-hidden="true" />
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {social.name}
                        <small>{social.handle}</small>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}
        <Link href={home} className="footer-wordmark" aria-label={copy.home}>
          <span className="brand-crop">
            <Image
              unoptimized
              src="/brand/irtc-wordmark-offwhite.svg"
              width={517}
              height={260}
              alt=""
            />
          </span>
        </Link>
        <p className="footer-descriptor">
          Cloud, Software &amp; AI Engineering
        </p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} IRTC</span>
          <span>{copy.footer.signature}</span>
          <nav className="footer-legal" aria-label={copy.footer.legal}>
            <Link href={pagePath(locale, "privacy")} prefetch={false}>
              {copy.footer.privacy}
            </Link>
            <Link href={pagePath(locale, "terms")} prefetch={false}>
              {copy.footer.terms}
            </Link>
            <ConsentSettings>{copy.footer.cookies}</ConsentSettings>
          </nav>
          <BackToTop>
            {copy.footer.top}
            <ArrowUp aria-hidden="true" />
          </BackToTop>
        </div>
      </footer>
    </ShellProvider>
  );
}
