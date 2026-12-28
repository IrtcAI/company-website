import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ServiceBreadcrumb } from "@/components/service-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import { absoluteUrl, pagePath } from "@/lib/routes";
import { breadcrumbs, faq, graph, jsonLd } from "@/lib/structured-data";
import assessment from "./images/AI-Workflow-Assessment.webp";
import automation from "./images/AI-Workflow-Automation.webp";
import agent from "./images/Custom-AI-Agent.webp";
import systems from "./images/Multi-Agent-Systems.webp";
import operations from "./images/Managed-AI-Operations.webp";
import packages from "./packages.json";
import styles from "./pricing.module.css";

const covers = new Map([
  ["ai-workflow-assessment", assessment],
  ["ai-workflow-automation", automation],
  ["custom-ai-agent", agent],
  ["multi-agent-systems", systems],
  ["managed-ai-operations", operations],
]);

const path = "/en/affiliate/whop";
const whop = "https://whop.com/irtc/";
const title = "IRTC on Whop | Affiliate guide";
const description =
  "Compare IRTC’s AI services on Whop, from workflow assessments to managed AI operations. See pricing in USD, package details and how referrals work.";
const images = [
  { url: "/opengraph-image", width: 1200, height: 630, alt: "IRTC" },
];

export const metadata: Metadata = {
  title,
  description,
  keywords: ["AI automation pricing", "AI agent development", "AI operations"],
  alternates: { canonical: path },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    images,
    url: absoluteUrl(path),
    siteName: "IRTC",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function WhopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  if ((await params).locale !== "en") notFound();
  const home = pagePath("en", "home");
  const affiliate = path + "#affiliate";
  const schema = graph(
    breadcrumbs([
      { name: "Home", path: home },
      { name: "Affiliate", path: affiliate },
      { name: "IRTC on Whop", path },
    ]),
    faq(packages.flatMap((item) => item.faq)),
  );

  return (
    <SiteShell
      locale="en"
      page="affiliate"
      affiliateUrl={whop}
      alternates={{
        en: path,
        "pt-BR": pagePath("pt-BR", "home"),
        es: pagePath("es", "home"),
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(schema)}
      />
      <section
        data-reveal
        className={"page-intro services-page-intro section-pad " + styles.intro}
      >
        <ServiceBreadcrumb
          label="Breadcrumb"
          items={[
            { label: "Home", href: home },
            { label: "Affiliate", href: "#affiliate" },
            { label: "IRTC on Whop" },
          ]}
        />
        <h1>Refer a team to IRTC on Whop</h1>
        <p>
          Match a team’s workflow to the right AI package. Check the scope and
          starting price here, then share your personal referral link from Whop.
        </p>
        <nav className={styles.index} aria-label="Compare AI services">
          {packages.map((item) => (
            <a key={item.id} href={"#" + item.id}>
              <span>{item.title}</span>
              <strong>From {item.plans[0].price}</strong>
            </a>
          ))}
        </nav>
      </section>
      <div className={"section-pad " + styles.catalog}>
        <section
          id="affiliate"
          data-reveal
          className={styles.guide}
          aria-label="How referrals work"
        >
          <div>
            <h2>Find an eligible offer</h2>
            <p>
              Open IRTC on Whop and check which offers are available to promote.
              Review the commission terms for the offer before recommending it.
            </p>
            <a href={whop} className={styles.action}>
              Open IRTC on Whop
            </a>
          </div>
          <div>
            <h2>Share your personal link</h2>
            <p>
              Copy your referral link in Whop and send it to the buyer. Let them
              know you may earn a commission if they purchase through your link.
            </p>
            <p>
              This guide and the public IRTC profile are for reference. For
              referral credit, the buyer should follow your personal link and
              complete checkout on Whop.
            </p>
          </div>
        </section>
        <p className={styles.note}>
          Prices are in USD. Managed AI Operations renews every 30 days. Other
          packages are one-time engagements. Cloud usage, model fees and
          third-party licenses are separate. Check availability and current
          pricing on Whop before sharing an offer.
        </p>
        {packages.map((item) => {
          const cover = covers.get(item.id);
          return (
            <section
              key={item.id}
              id={item.id}
              data-reveal
              className={styles.offer}
            >
              <div>
                {cover && (
                  <Image
                    src={cover}
                    alt=""
                    className={styles.image}
                    sizes="(max-width: 800px) 92vw, (max-width: 1440px) 38vw, 550px"
                  />
                )}
                <h2>{item.title}</h2>
                <p>{item.intro}</p>
                <a href="#affiliate" className={styles.action}>
                  How to refer a team
                </a>
              </div>
              <div>
                <dl className={styles.plans}>
                  {item.plans.map((plan) => (
                    <div key={plan.name}>
                      <dt>
                        {plan.name} <strong>{plan.price}</strong>
                      </dt>
                      <dd>{plan.scope}</dd>
                    </div>
                  ))}
                </dl>
                {item.id === "ai-workflow-assessment" && (
                  <p className={styles.credit}>
                    <strong>
                      Use your assessment fee toward implementation.
                    </strong>{" "}
                    Book{" "}
                    <a href="#ai-workflow-automation">AI Workflow Automation</a>{" "}
                    within 30 days of paying for your assessment. We verify the
                    credit before payment. A $479 assessment brings a $1,799
                    Professional automation project down to $1,320 due.
                  </p>
                )}
                <h3>Common questions</h3>
                {item.faq.map(({ question, answer }) => (
                  <details key={question}>
                    <summary>{question}</summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </SiteShell>
  );
}
