import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/contact-cta";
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
const title = "AI automation and agent services on Whop | IRTC";
const description =
  "Compare IRTC’s AI services on Whop, from workflow assessments to managed AI operations. See pricing in USD, package details and how referrals work.";
const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "IRTC" }];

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
  const services = pagePath("en", "services");
  const schema = graph(
    breadcrumbs([
      { name: "Home", path: home },
      { name: "Services", path: services },
      { name: "IRTC on Whop", path },
    ]),
    faq(packages.flatMap((item) => item.faq)),
  );

  return (
    <SiteShell
      locale="en"
      page="services"
      alternates={{
        en: path,
        "pt-BR": pagePath("pt-BR", "services"),
        es: pagePath("es", "services"),
      }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <section className="page-intro services-page-intro section-pad">
        <ServiceBreadcrumb
          label="Breadcrumb"
          items={[
            { label: "Home", href: home },
            { label: "Services", href: services },
            { label: "IRTC on Whop" },
          ]}
        />
        <h1>AI automation and agents on Whop</h1>
        <p>
          Compare five ways IRTC can help your team, from finding the right
          workflow to automate to managing agents in production.
        </p>
        <nav className={styles.index} aria-label="Compare AI services">
          {packages.map((item) => (
            <a key={item.id} href={"#" + item.id}>
              <span>{item.title}</span>
              <strong>From {item.plans[0].price} ↓</strong>
            </a>
          ))}
        </nav>
      </section>
      <div className={"section-pad " + styles.catalog}>
        <section className={styles.guide} aria-label="How Whop works">
          <div>
            <h2>Buying through Whop</h2>
            <p>
              Whop is the marketplace where you can check out when a package
              is available. IRTC works directly with your team to define the
              scope, deliver the work and walk you through the result.
            </p>
            <a href="https://whop.com/irtc/" className={styles.action}>
              View IRTC on Whop <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div>
            <h2>Referring a team?</h2>
            <p>
              Share this guide to help the team compare packages. For example,
              if they know which steps slow them down but need help estimating
              the savings, start with the assessment.
            </p>
            <p>
              Send your personal Whop referral link separately. Buyers should
              use that link at checkout so you can earn a commission on eligible
              purchases. This guide does not track referrals.
            </p>
          </div>
        </section>
        <p className={styles.note}>
          Prices are in USD. Managed AI Operations renews every 30 days.
          Other packages are one-time engagements. Cloud usage, model fees
          and third-party licenses are separate. We confirm scope and
          availability with you before payment.
        </p>
        {packages.map((item) => {
          const cover = covers.get(item.id);
          return (
            <section key={item.id} id={item.id} className={styles.offer}>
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
                <Link href={pagePath("en", "contact")} className={styles.action}>
                  Discuss {item.title} <span aria-hidden="true">↗</span>
                </Link>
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
                    <strong>Use your assessment fee toward implementation.</strong>{" "}
                    Book <a href="#ai-workflow-automation">AI Workflow Automation</a>{" "}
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
      <ContactCta
        locale="en"
        title="Which workflow would you like to improve?"
        text="Tell us what triggers it, which tools you use and where work gets stuck. Leave out private customer data."
        action="Discuss your workflow"
      />
    </SiteShell>
  );
}
