import { createElement, ImgHTMLAttributes } from "react";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContactSection } from "@/components/contact-section";
import { LegalPage } from "@/components/legal-page";
import { SiteShell } from "@/components/site-shell";
import { company } from "@/lib/company";
import { content } from "@/lib/content";
import {
  legalCopy,
  legalHref,
  richParts,
  type LegalPage as LegalPageKind,
} from "@/lib/copy/legal";
import { markdownPage } from "@/lib/page-markdown";
import { locales, pagePath } from "@/lib/routes";

vi.mock("next/image", () => ({
  default: (props: ImgHTMLAttributes<HTMLImageElement>) =>
    createElement("img", props),
}));
vi.mock("next/dynamic", () => ({ default: () => () => null }));

const legalPages: LegalPageKind[] = ["privacy", "terms"];

function texts(page: LegalPageKind, locale: (typeof locales)[number]) {
  return legalCopy[page][locale].sections.flatMap((section) => [
    ...(section.paragraphs ?? []),
    ...(section.items ?? []),
    ...(section.closing ?? []),
  ]);
}

describe("legal copy", () => {
  it("has the same sections in every locale", () => {
    for (const page of legalPages) {
      const counts = locales.map(
        (locale) => legalCopy[page][locale].sections.length,
      );
      expect(new Set(counts).size).toBe(1);

      for (const locale of locales) {
        const ids = legalCopy[page][locale].sections.map(({ id }) => id);
        expect(new Set(ids).size).toBe(ids.length);
      }
    }
  });

  it("keeps a cookies section that the consent notice can link to", () => {
    for (const locale of locales)
      expect(
        legalCopy.privacy[locale].sections.some(({ id }) => id === "cookies"),
      ).toBe(true);
  });

  it("names the controller and the privacy contact in every locale", () => {
    for (const page of legalPages)
      for (const locale of locales) {
        const all = texts(page, locale).join(" ");
        expect(all).toContain(company.legalName);
        expect(all).toContain(company.cnpj);
        expect(all).toContain(`mailto:${company.email}`);
      }
  });

  it("only links to known pages, e-mail or https addresses", () => {
    for (const page of legalPages)
      for (const locale of locales)
        for (const text of texts(page, locale))
          for (const part of richParts(text)) {
            if (part.type === "text") {
              expect(part.text).not.toMatch(/\]\(/);
              continue;
            }
            expect(legalHref(part.target, locale)).toMatch(
              /^(\/|mailto:|https:\/\/)/,
            );
          }
  });
});

describe("legal pages", () => {
  it("renders the privacy policy with its contents, date and inline links", () => {
    render(
      <LegalPage
        locale="pt-BR"
        page="privacy"
        cookieSettingsLabel="Preferências de cookies"
      />,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Política de privacidade",
      }),
    ).toBeVisible();
    expect(document.querySelector("time")).toHaveAttribute(
      "dateTime",
      "2026-12-22",
    );

    const contents = screen.getByRole("navigation", { name: "Nesta página" });
    expect(
      within(contents).getByRole("link", { name: "Seus direitos" }),
    ).toHaveAttribute("href", "#direitos");

    expect(
      screen.getAllByRole("link", { name: company.email })[0],
    ).toHaveAttribute("href", `mailto:${company.email}`);
    expect(screen.getByRole("link", { name: "Termos de uso" })).toHaveAttribute(
      "href",
      "/termos",
    );
  });

  it("serves Markdown copies with the same text and absolute links", () => {
    for (const locale of locales) {
      const privacy = markdownPage(pagePath(locale, "privacy"));
      const terms = markdownPage(pagePath(locale, "terms"));

      expect(privacy?.markdown).toContain(
        `# ${legalCopy.privacy[locale].title}`,
      );
      expect(privacy?.markdown).toContain(
        `(https://irtc.com.br${pagePath(locale, "terms")})`,
      );
      expect(terms?.markdown).toContain(`# ${legalCopy.terms[locale].title}`);
      expect(terms?.markdown).toContain(company.cnpj);
    }
  });
});

describe("links to the legal pages", () => {
  it("lists privacy and terms in the footer of every locale", () => {
    for (const locale of locales) {
      const { unmount } = render(
        <SiteShell locale={locale} page="home">
          <p>Home</p>
        </SiteShell>,
      );
      const legal = screen.getByRole("navigation", {
        name: content[locale].footer.legal,
      });

      expect(
        within(legal).getByRole("link", {
          name: content[locale].footer.privacy,
        }),
      ).toHaveAttribute("href", pagePath(locale, "privacy"));
      expect(
        within(legal).getByRole("link", { name: content[locale].footer.terms }),
      ).toHaveAttribute("href", pagePath(locale, "terms"));
      unmount();
    }
  });

  it("points the contact form to the privacy policy", () => {
    render(<ContactSection locale="pt-BR" />);
    expect(
      screen.getByRole("link", { name: "Como tratamos seus dados" }),
    ).toHaveAttribute("href", "/privacidade");
  });
});
