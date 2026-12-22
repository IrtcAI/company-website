import { addressLines, company, openingHours } from "./company";
import { content, type Locale } from "./content";
import { aboutCopy } from "./copy/about";
import { founderCopy } from "./copy/founder";
import { engagementCopy } from "./copy/engagement";
import { serviceScopeCopy } from "./copy/service-scopes";
import { useCaseCopy } from "./copy/use-case";
import { founderJobTitle, homeCopy, pageCopy } from "./copy/pages";
import {
  absoluteUrl,
  feedPath,
  locales,
  pagePath,
  SITE_URL,
  type Page,
} from "./routes";
import {
  pillarNames,
  pillars,
  services,
  type Service,
  type ServiceCopy,
} from "./services";
import { SLOGAN } from "./structured-data";

const localeLabel: Record<Locale, string> = {
  "pt-BR": "Portuguese",
  en: "English",
  es: "Spanish",
};

const preferredTechOrder = [
  "TypeScript",
  "JavaScript",
  "Node.js",
  "NestJS",
  "Next.js",
  "React",
  "React Native",
  "Vue.js",
  "Python",
  "Django",
  "FastAPI",
  "PostgreSQL",
  "pgvector",
  "Redis",
  "AWS",
  "GitHub",
];

const capabilities = [
  "AI agents",
  "retrieval-augmented generation (RAG)",
  "agentic pipelines",
  "semantic search",
  "vector databases",
  "ETL/ELT data pipelines",
  "analytics",
  "cloud infrastructure",
  "DevOps (CI/CD, automated tests, rollback)",
  "CloudOps (logs, metrics, alerts, recovery runbooks)",
  "FinOps (AWS cost assessment with read-only access)",
  "ERP and CRM systems",
  "APIs",
  "integrations",
  "process automation",
];

export function technologies(): string[] {
  const used = new Set(services.flatMap((service) => service.technologies));
  used.add("JavaScript");
  const ordered = preferredTechOrder.filter((tech) => used.has(tech));
  const extra = [...used]
    .filter((tech) => !preferredTechOrder.includes(tech))
    .sort();
  return [...ordered, ...extra];
}

function link(label: string, path: string, summary: string) {
  return `- [${label}](${absoluteUrl(path)}): ${summary}`;
}

function introSection(): string {
  const address = addressLines("en").join(", ");
  const hours = openingHours("en");
  return [
    `Official website: ${SITE_URL}`,
    `Business contact: ${company.email}`,
    `Founder: ${company.founder.name}, ${founderJobTitle} (${company.founder.linkedin}).`,
    `Address: ${address}.`,
    `Business hours: ${hours.weekdays}; ${hours.weekend} (Belém, Brazil time).`,
    `Languages: Brazilian Portuguese (default), English and Spanish.`,
  ].join("\n");
}

function pagesSection(): string {
  const pages: {
    label: string;
    page: Page;
    summary: (locale: Locale) => string;
  }[] = [
    {
      label: "Home",
      page: "home",
      summary: (l) => homeCopy[l].description,
    },
    {
      label: "Services",
      page: "services",
      summary: (l) => pageCopy.services[l].description,
    },
    {
      label: "About",
      page: "about",
      summary: (l) => pageCopy.about[l].description,
    },
    {
      label: "Founder",
      page: "founder",
      summary: (l) => pageCopy.founder[l].description,
    },
    {
      label: "Culture",
      page: "culture",
      summary: (l) => pageCopy.culture[l].description,
    },
    {
      label: "Mission",
      page: "mission",
      summary: (l) => pageCopy.mission[l].description,
    },
    {
      label: "Vision",
      page: "vision",
      summary: (l) => pageCopy.vision[l].description,
    },
    {
      label: "Contact",
      page: "contact",
      summary: (l) => pageCopy.contact[l].description,
    },
    {
      label: "Privacy policy",
      page: "privacy",
      summary: (l) => pageCopy.privacy[l].description,
    },
    {
      label: "Terms of use",
      page: "terms",
      summary: (l) => pageCopy.terms[l].description,
    },
  ];

  const lines = pages.flatMap(({ label, page, summary }) =>
    locales.map((locale) =>
      link(
        `${label} (${localeLabel[locale]})`,
        pagePath(locale, page),
        summary(locale),
      ),
    ),
  );

  return ["## Pages", "", ...lines].join("\n");
}

function servicesSection(): string {
  const lines = services.map((service) => {
    const copy = service.copy.en;
    return link(
      copy.title,
      pagePath("en", "services", copy.slug),
      copy.summary,
    );
  });

  return [
    "## Services",
    "",
    ...lines,
    "",
    "Each service page above is also published in Portuguese (/servicos/...) and Spanish (/es/servicios/...); see the services index in each language for the localized links.",
  ].join("\n");
}

function pillarsSection(): string {
  const lines = pillars.map((id) => {
    const names = services
      .filter((service) => service.pillar === id)
      .map((service) => service.copy.en.title);
    return `- ${pillarNames[id]}: ${names.join(", ")}.`;
  });

  return [
    "## Engineering pillars",
    "",
    "Services are organized into three pillars.",
    "",
    ...lines,
    "",
    "Continuous Engineering is the continuity model across the three pillars: evolution, optimization, reliability and modernization after delivery. Scope, cadence and support are set according to each operation.",
  ].join("\n");
}

function howWeWorkSection(): string {
  return ["## How we work", "", aboutCopy.en.howText].join("\n");
}

function technologiesSection(): string {
  return [
    "## Technologies",
    "",
    `Capabilities include ${capabilities.join(", ")}.`,
    "",
    `Technology choices depend on the project. Our toolkit includes ${technologies().join(", ")}.`,
  ].join("\n");
}

function irisSection(): string {
  return [
    "## Iris",
    "",
    `${content.en.contact.irisText} ${content.en.iris.disclaimer}`,
  ].join("\n");
}

function contactSection(): string {
  const lines = locales.map((locale) =>
    link(
      `Contact (${localeLabel[locale]})`,
      pagePath(locale, "contact"),
      pageCopy.contact[locale].description,
    ),
  );

  return ["## Contact", "", ...lines, "", `Email: ${company.email}`].join("\n");
}

function discoverySection(): string {
  return [
    "## Discovery",
    "",
    link(
      "Public sitemap",
      "/sitemap.xml",
      "Indexable website routes and language alternatives.",
    ),
    link(
      "Crawler policy",
      "/robots.txt",
      "Public crawling rules; API endpoints are not content sources.",
    ),
    link(
      "Markdown copies",
      "/index.md",
      "Every page is also served as Markdown: add .md to its path (the home page is /index.md), or request the page with Accept: text/markdown.",
    ),
    ...locales.map((locale) =>
      link(
        `Feed (${localeLabel[locale]})`,
        feedPath(locale),
        "RSS with the full text of every page in that language.",
      ),
    ),
  ].join("\n");
}

function engagementSection(): string {
  const copy = engagementCopy.en;
  return [
    `## ${copy.title}`,
    copy.intro,
    ...copy.items.map(
      (item) =>
        `### ${item.title}\n\n${item.problem}\n\n${copy.deliveryLabel}: ${item.delivery}\n\n${copy.decisionLabel}: ${item.decision}`,
    ),
  ].join("\n\n");
}

function featuredCaseSection(): string {
  const copy = useCaseCopy.en;
  return [
    `## ${copy.title}`,
    `${copy.label}. ${copy.intro}`,
    copy.steps
      .map((step, index) => `${index + 1}. ${step.title}: ${step.text}`)
      .join("\n"),
    copy.measure,
    copy.note,
  ].join("\n\n");
}

function optionalSection(): string {
  return [
    "## Founder experience",
    "",
    ...founderCopy.en.bio,
    "",
    "## Optional",
    "",
    `- [Founder professional profile](${company.founder.linkedin}): Public professional background of ${company.founder.name}. This is a personal profile, not a company social account.`,
  ].join("\n");
}

export function buildLlmsTxt(): string {
  return [
    "# IRTC",
    "",
    `> ${homeCopy.en.organization} ${SLOGAN} The website is available in Brazilian Portuguese, English and Spanish, with a dedicated page per language for each topic below.`,
    "",
    introSection(),
    "",
    pagesSection(),
    "",
    servicesSection(),
    "",
    pillarsSection(),
    "",
    engagementSection(),
    "",
    featuredCaseSection(),
    "",
    howWeWorkSection(),
    "",
    technologiesSection(),
    "",
    irisSection(),
    "",
    contactSection(),
    "",
    discoverySection(),
    "",
    optionalSection(),
    "",
  ].join("\n");
}

function serviceDetailSection(service: Service): string {
  const copy = service.copy.en as ServiceCopy & {
    intro?: string;
    deliverables?: string[];
    faq?: { question: string; answer: string }[];
  };
  const url = absoluteUrl(pagePath("en", "services", copy.slug));
  const lines = [
    `### ${copy.title}`,
    "",
    `${url}`,
    "",
    copy.intro ?? copy.summary,
  ];

  if (copy.deliverables?.length) {
    lines.push("", "Deliverables:");
    lines.push(...copy.deliverables.map((item) => `- ${item}`));
  }

  const scopes = serviceScopeCopy.en[service.id];
  if (scopes) {
    lines.push("", `${scopes.title}. ${scopes.intro}`);
    for (const scope of scopes.items)
      lines.push(
        `- ${scope.name}: ${scope.title}. ${scope.text} ${scopes.receivesLabel}: ${scope.receives.join("; ")}. ${scopes.excludesLabel}: ${scope.excludes.join("; ")}.`,
      );
  }

  if (copy.faq?.length) {
    lines.push("", "FAQ:");
    copy.faq.forEach((item) => lines.push(`- ${item.question} ${item.answer}`));
  }

  lines.push("", `Technologies: ${service.technologies.join(", ")}.`);

  return lines.join("\n");
}

export function buildLlmsFullTxt(): string {
  return [
    "# IRTC",
    "",
    `> IRTC is a Cloud, Software & AI Engineering company based in Belém, Pará, Brazil, providing cloud and AI consulting on AWS focused on connecting existing systems and cutting operational rework. ${SLOGAN} Full reference version of /llms.txt, with expanded detail for every service.`,
    "",
    introSection(),
    "",
    pagesSection(),
    "",
    "## Services (full detail)",
    "",
    ...services.map(serviceDetailSection).flatMap((section) => [section, ""]),
    pillarsSection(),
    "",
    engagementSection(),
    "",
    featuredCaseSection(),
    "",
    howWeWorkSection(),
    "",
    technologiesSection(),
    "",
    irisSection(),
    "",
    contactSection(),
    "",
    discoverySection(),
    "",
    optionalSection(),
    "",
  ].join("\n");
}
