import { createElement, ImgHTMLAttributes } from "react";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContactSection } from "@/components/contact-section";
import { SiteExperience } from "@/components/site-experience";
import { SiteShell } from "@/components/site-shell";
import { CONSENT_KEY } from "@/lib/analytics";
import { content, type Locale } from "@/lib/content";
import { services } from "@/lib/services";
import ServicePage from "@/app/[locale]/services/[slug]/page";

vi.mock("next/image", () => ({
  default: (props: ImgHTMLAttributes<HTMLImageElement>) =>
    createElement("img", props),
}));
vi.mock("@/components/hero-world", () => ({ HeroWorld: () => null }));
vi.mock("next/dynamic", () => ({ default: () => () => null }));

function renderHome(locale: Locale = "pt-BR") {
  return render(
    <SiteShell locale={locale} page="home">
      <SiteExperience locale={locale} />
    </SiteShell>,
  );
}

function renderContact() {
  return render(
    <SiteShell locale="pt-BR" page="contact">
      <ContactSection locale="pt-BR" />
    </SiteShell>,
  );
}

describe("institutional experience", () => {
  it("introduces the manifesto before the services", () => {
    const { container } = renderHome();
    const sections = [...container.querySelectorAll("#manifesto, #servicos")];

    expect(sections.map((section) => section.id)).toEqual([
      "manifesto",
      "servicos",
    ]);
    expect(screen.getByText("02 / SERVIÇOS")).toBeVisible();
    expect(container.querySelector(".development-backdrop")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("navigates and moves focus without adding a URL fragment", async () => {
    renderHome();
    await userEvent.click(screen.getAllByRole("link", { name: "Serviços" })[0]);
    expect(document.activeElement?.id).toBe("servicos");
    expect(location.hash).toBe("");
  });

  it("tracks the visible section, sticks the header and returns to the top", async () => {
    type Callback = (
      entries: {
        target: Element;
        isIntersecting: boolean;
        intersectionRatio: number;
      }[],
    ) => void;

    const watchers = new Map<Element, Callback>();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(private callback: Callback) {}

        observe(target: Element) {
          watchers.set(target, this.callback);
        }

        unobserve() {}

        disconnect() {}
      },
    );

    const { container } = renderHome();
    const report = (id: string, isIntersecting: boolean) => {
      const target = document.getElementById(id) as Element;
      act(() =>
        watchers.get(target)?.([
          { target, isIntersecting, intersectionRatio: isIntersecting ? 1 : 0 },
        ]),
      );
    };

    const header = container.querySelector(".site-header");
    expect(header).toHaveAttribute("data-stuck", "false");
    expect(container.querySelector(".back-to-top")).toBeNull();

    report("servicos", true);
    const [services] = screen.getAllByRole("link", { name: "Serviços" });
    expect(services).toHaveAttribute("aria-current", "location");

    act(() => {
      window.scrollY = 400;
      window.dispatchEvent(new Event("scroll"));
    });
    expect(header).toHaveAttribute("data-stuck", "true");

    const footer = container.querySelector(".site-footer") as HTMLElement;
    await userEvent.click(
      within(footer).getByRole("link", { name: "Voltar ao início" }),
    );
    expect(document.activeElement).toHaveAttribute("id", "conteudo");
    expect(screen.queryByText(/Imagem pública da marca/)).toBeNull();
  });

  it("saves the explicit theme and restores the saved mode", async () => {
    document.documentElement.dataset.theme = "dark";
    renderHome();
    const select = screen.getByLabelText("Aparência");
    await waitFor(() => expect(select).toHaveValue("dark"));

    await userEvent.selectOptions(select, "light");
    expect(localStorage.getItem("irtc-theme")).toBe("light");
    expect(document.documentElement.dataset.theme).toBe("light");

    await userEvent.selectOptions(select, "system");
    expect(document.documentElement.dataset.theme).toBe("system");
  });

  it("exposes direct links to the home in each language", () => {
    renderHome();
    const languages = within(screen.getByRole("group", { name: "Idioma" }));
    expect(
      languages.getByRole("link", { name: "PT (Português)" }),
    ).toHaveAttribute("aria-current", "page");
    expect(languages.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/en",
    );
    expect(
      languages.getByRole("link", { name: "ES (Español)" }),
    ).toHaveAttribute("href", "/es");
  });

  it("links to the same service in the selected language", async () => {
    render(
      await ServicePage({
        params: Promise.resolve({
          locale: "pt-BR",
          slug: "nuvem-e-arquitetura",
        }),
      }),
    );
    const languages = within(screen.getByRole("group", { name: "Idioma" }));
    expect(languages.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/en/services/cloud-and-architecture",
    );
    expect(
      languages.getByRole("link", { name: "ES (Español)" }),
    ).toHaveAttribute("href", "/es/servicios/nube-y-arquitectura");
  });

  it("renders English content and updates the document language", () => {
    renderHome("en");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "We engineer what moves your business forward.",
    );
    expect(document.documentElement.lang).toBe("en");
  });

  it("renders no recommendations, projects or client names while none are approved", () => {
    renderHome();

    expect(document.getElementById("depoimentos")).toBeNull();
    expect(document.getElementById("projetos")).toBeNull();
    expect(document.body.textContent).not.toMatch(
      /LeafLink|Dasa|Perfect Pay|4,9\/5|mi pessoas/,
    );
  });

  it("renders the founder portrait and one accessible manifesto", () => {
    renderHome();

    expect(
      screen.getByRole("img", {
        name: "Retrato de Iago Rodrigues, fundador da IRTC",
      }),
    ).toHaveAttribute("loading", "lazy");
    expect(
      screen.getAllByRole("heading", {
        name: /Engenharia próxima\s*da sua operação\./,
      }),
    ).toHaveLength(1);
    expect(document.querySelectorAll("#manifesto")).toHaveLength(1);
    expect(
      screen.getByRole("link", { name: /Conheça a trajetória do Iago/ }),
    ).toHaveAttribute("href", "/fundador");
  });

  it("presents the three pillars and continuity without service cards", () => {
    const { container } = renderHome();
    const section = container.querySelector("#servicos") as HTMLElement;

    expect(section.querySelectorAll(".service-card")).toHaveLength(0);
    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent)
        .slice(0, 4),
    ).toEqual([
      "Cloud Engineering",
      "AI Engineering",
      "Software Engineering",
      "Continuous Engineering",
    ]);
    expect(
      within(section).getByRole("link", { name: /Ver todos os serviços/ }),
    ).toHaveAttribute("href", "/servicos");
    expect(
      within(section).getByRole("link", { name: content["pt-BR"].hero.cta }),
    ).toHaveAttribute("href", "/contato");
  });

  it("shows the tools row as a plain, non-interactive list", () => {
    const { container } = renderHome();
    const section = container.querySelector("#servicos") as HTMLElement;

    expect(within(section).getByText("PostgreSQL")).toBeVisible();
    expect(within(section).getByText("Amazon Bedrock")).toBeVisible();
    expect(
      section.querySelectorAll(".tech-tokens-focus .tech-token"),
    ).toHaveLength(4);
    expect(section.querySelectorAll(".tech-token button")).toHaveLength(0);
  });

  it("pauses motion and moves the contact form to its own page", async () => {
    renderHome();
    await userEvent.click(
      screen.getByRole("button", { name: "Pausar animações" }),
    );
    expect(
      screen.getByRole("button", { name: "Ativar animações" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(document.getElementById("contato")).toBeNull();
    const [heroCta] = screen.getAllByRole("link", {
      name: content["pt-BR"].hero.cta,
    });
    expect(heroCta).toHaveAttribute("href", "/contato");
    expect(
      screen.getByRole("link", { name: content["pt-BR"].hero.secondaryCta }),
    ).toHaveAttribute("href", "/servicos");
  });

  function fillContact(name = "Cliente Teste") {
    fireEvent.change(screen.getByLabelText("Seu nome"), {
      target: { value: name },
    });
    fireEvent.change(screen.getByLabelText("E-mail"), {
      target: { value: "cliente@empresa.com" },
    });
    fireEvent.change(screen.getByLabelText(/O que acontece hoje/), {
      target: { value: "Relatórios manuais atrasam o fechamento." },
    });
  }

  function submitContact() {
    fireEvent.submit(
      screen.getByRole("button", { name: "Enviar mensagem" }).closest("form")!,
    );
  }

  it("keeps the form values and reports failed delivery", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 502 });
    vi.stubGlobal("fetch", fetchMock);
    renderContact();
    fillContact();
    submitContact();

    expect(await screen.findByText(/Não foi possível enviar/)).toBeVisible();
    expect(screen.getByLabelText("Seu nome")).toHaveValue("Cliente Teste");
    expect(screen.queryByText(/Mensagem enviada\./)).toBeNull();
  });

  it("does not report success when the transport fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    renderContact();
    fillContact();
    submitContact();

    expect(await screen.findByText(/Não foi possível enviar/)).toBeVisible();
    expect(screen.queryByText(/Mensagem enviada\./)).toBeNull();
    expect(screen.getByLabelText("Seu nome")).toHaveValue("Cliente Teste");
  });

  it("blocks empty submissions and links each error to its field", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    renderContact();
    submitContact();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Seu nome")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.getByLabelText("E-mail")).toHaveAccessibleDescription(
      /Use o e-mail da sua empresa\..*Informe um e-mail/,
    );
    expect(
      screen.getByRole("link", { name: "Informe seu nome." }),
    ).toHaveAttribute("href", `#${screen.getByLabelText("Seu nome").id}`);
  });

  it("sends the topic grouped by pillar and accepts the undecided option", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    renderContact();
    const select = screen.getByLabelText(/Assunto/);

    expect(
      [...select.querySelectorAll("optgroup")].map((group) => group.label),
    ).toEqual(["Cloud Engineering", "AI Engineering", "Software Engineering"]);
    expect(select).toHaveValue("undecided");

    fillContact();
    submitContact();
    await screen.findByText(/Mensagem enviada\./);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).service).toBe(
      "undecided",
    );
  });

  it.each(["granted", "denied", null])(
    "honors %s consent for contact attribution",
    async (consent) => {
      const fetchMock = vi.fn().mockResolvedValue({ ok: true });
      vi.stubGlobal("fetch", fetchMock);
      try {
        delete window.dataLayer;
        if (consent) localStorage.setItem(CONSENT_KEY, consent);
        window.history.replaceState(
          null,
          "",
          "/contato?servico=integrations&utm_source=google&utm_medium=cpc&utm_campaign=aws_para&gclid=private",
        );
        renderContact();
        fillContact();
        submitContact();
        await screen.findByText(/Mensagem enviada\./);
        const { campaign, service } = JSON.parse(
          fetchMock.mock.calls[0][1].body,
        );
        expect(service).toBe("integrations");
        const expected = {
          utm_source: "google",
          utm_medium: "cpc",
          utm_campaign: "aws_para",
        };
        if (consent === "granted") {
          expect(campaign).toEqual(expected);
          expect(window.dataLayer).toContainEqual({
            event: "contact_submit",
            topic: "integrations",
            ...expected,
          });
        } else {
          expect(campaign).toEqual({});
          expect(window.dataLayer ?? []).not.toContainEqual(
            expect.objectContaining({ event: "contact_submit" }),
          );
        }
      } finally {
        localStorage.removeItem(CONSENT_KEY);
        delete window.dataLayer;
        window.history.replaceState(null, "", "/");
      }
    },
  );

  it("preselects the topic requested by a service page", () => {
    window.history.replaceState(null, "", "/contato?servico=mobile-apps");
    renderContact();
    expect(screen.getByLabelText(/Assunto/)).toHaveValue("mobile-apps");
    expect(
      screen.getByRole("button", { name: /Comece com a Iris/ }),
    ).toBeVisible();
    window.history.replaceState(null, "", "/");
  });

  it("shows the address, hours and every service in the footer", () => {
    const { container } = renderContact();
    const footer = container.querySelector(".site-footer") as HTMLElement;

    expect(within(footer).getByText("Belém · PA · Brasil")).toBeVisible();
    expect(
      within(footer).getByText("Atendimento remoto no Brasil e no exterior"),
    ).toBeVisible();
    expect(within(footer).getByText("Sáb e dom: fechado")).toBeVisible();
    expect(
      within(footer).getByRole("link", { name: "Aplicativos para celular" }),
    ).toHaveAttribute("href", "/servicos/aplicativos");
    expect(
      within(footer).getByRole("link", { name: "contato@irtc.com.br" }),
    ).toHaveAttribute("href", "mailto:contato@irtc.com.br");
    for (const link of screen.getAllByRole("link", {
      name: content["pt-BR"].talk,
    }))
      expect(link).toHaveAttribute("aria-current", "page");
  });

  it("clears the form only after confirmed delivery", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    renderContact();

    fillContact();
    submitContact();

    expect(
      (await screen.findByText(/Mensagem enviada\./)).closest(".toast"),
    ).toHaveClass("is-success");
    expect(screen.getByLabelText("Seu nome")).toHaveValue("");
  });

  it("renders a service page with its FAQ and a contact call to action", async () => {
    const service = services.find((item) => item.id === "mobile-apps")!;
    const page = await ServicePage({
      params: Promise.resolve({
        locale: "pt-BR",
        slug: service.copy["pt-BR"].slug,
      }),
    });
    render(page);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: service.copy["pt-BR"].title,
      }),
    ).toBeVisible();
    expect(
      screen.getByText(service.copy["pt-BR"].faq[0].question),
    ).toBeVisible();
    expect(
      screen.getByRole("heading", {
        name: content["pt-BR"].solutions.cta.title,
      }),
    ).toBeVisible();
  });

  it.each(services)(
    "gives the $id service page a signature visual and a stack tied to a function",
    async (service) => {
      const page = await ServicePage({
        params: Promise.resolve({
          locale: "pt-BR",
          slug: service.copy["pt-BR"].slug,
        }),
      });
      const { container } = render(page);

      expect(
        container.querySelector(`.sv[data-scene="${service.id}"]`),
      ).not.toBeNull();
      expect(container.querySelectorAll(".sp-stack-card")).toHaveLength(
        service.stack.length,
      );
      expect(container.querySelectorAll(".service-faq-item")).toHaveLength(
        service.copy["pt-BR"].faq.length,
      );
    },
  );

  it("shows the header at the top of the page and keeps it without the scroll-story", () => {
    window.scrollY = 0;
    const { container } = renderHome();
    const header = container.querySelector(".site-header") as HTMLElement;
    expect(header).toHaveAttribute("data-visible", "true");

    act(() => {
      window.scrollY = 400;
      window.dispatchEvent(new Event("scroll"));
    });
    expect(header).toHaveAttribute("data-visible", "true");
  });

  it("always shows the header on inner pages", () => {
    const { container } = renderContact();
    expect(container.querySelector(".site-header")).toHaveAttribute(
      "data-visible",
      "true",
    );
  });

  function renderGrowingStory() {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );

    window.scrollY = 0;
    const { container } = renderHome();
    const header = container.querySelector(".site-header") as HTMLElement;
    const story = container.querySelector(".intro-story") as HTMLElement;
    story.getBoundingClientRect = () => ({ bottom: 400 }) as unknown as DOMRect;
    expect(story).toHaveAttribute("data-enhanced", "true");
    return { header, story };
  }

  it("hides the header while the scroll-story grows and shows it again once it finishes", () => {
    const { header, story } = renderGrowingStory();
    expect(header).toHaveAttribute("data-visible", "true");

    act(() => {
      window.scrollY = 300;
      story.dataset.progress = "0.4";
      window.dispatchEvent(new Event("scroll"));
    });
    expect(header).toHaveAttribute("data-visible", "false");

    act(() => {
      story.dataset.progress = "1";
      window.dispatchEvent(new Event("scroll"));
    });
    expect(header).toHaveAttribute("data-visible", "true");
  });

  it("shows the header once a header control receives focus", () => {
    const { header, story } = renderGrowingStory();
    act(() => {
      window.scrollY = 300;
      story.dataset.progress = "0.4";
      window.dispatchEvent(new Event("scroll"));
    });
    expect(header).toHaveAttribute("data-visible", "false");

    const [about] = screen.getAllByRole("link", { name: "Sobre" });
    act(() => about.focus());
    expect(header).toHaveAttribute("data-visible", "true");
  });

  it("lists every service plus a link to the services index in the Serviços dropdown", () => {
    const { container } = renderHome();
    const panel = container.querySelector("#services-menu") as HTMLElement;

    for (const service of services) {
      const link = within(panel).getByRole("link", {
        name: new RegExp(service.copy["pt-BR"].title),
      });
      expect(link).toHaveAttribute(
        "href",
        `/servicos/${service.copy["pt-BR"].slug}`,
      );
    }

    expect(
      within(panel).getByRole("link", { name: /Ver todos os serviços/ }),
    ).toHaveAttribute("href", "/servicos");
  });

  it("opens the services dropdown on hover, with a hover-intent delay on close", () => {
    vi.useFakeTimers();
    const { container } = renderHome();
    const nav = container.querySelector(".nav-services") as HTMLElement;
    const toggle = within(nav).getByRole("button");

    expect(toggle).toHaveAttribute("aria-expanded", "false");

    act(() => fireEvent.mouseEnter(nav));
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    act(() => fireEvent.mouseLeave(nav));
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    act(() => vi.advanceTimersByTime(200));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the services dropdown on Escape and refocuses the trigger", () => {
    const { container } = renderHome();
    const nav = container.querySelector(".nav-services") as HTMLElement;
    const trigger = within(nav).getByRole("link", { name: "Serviços" });
    const toggle = within(nav).getByRole("button");

    act(() => fireEvent.mouseEnter(nav));
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    act(() => fireEvent.keyDown(nav, { key: "Escape" }));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.activeElement).toBe(trigger);
  });

  it("toggles the services dropdown from its disclosure button", async () => {
    const { container } = renderHome();
    const nav = container.querySelector(".nav-services") as HTMLElement;
    const toggle = within(nav).getByRole("button");

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("lists services as a nested group in the mobile menu", async () => {
    const { container } = renderHome();
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    const group = container.querySelector(".mobile-services") as HTMLElement;

    expect(
      within(group).getByRole("link", { name: "Serviços" }),
    ).toHaveAttribute("href", "/#servicos");
    const toggle = within(group).getByRole("button");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    for (const service of services)
      expect(
        within(group).getByText(service.copy["pt-BR"].title),
      ).toBeInTheDocument();
  });

  it("opens the mobile menu as a modal and closes it from the X or a link", async () => {
    const { container } = renderHome();
    const open = screen.getByRole("button", { name: "Menu" });
    const panel = container.querySelector(
      "#mobile-menu-panel",
    ) as HTMLDialogElement;

    expect(panel).not.toHaveAttribute("open");
    await userEvent.click(open);
    expect(panel).toHaveAttribute("open");
    expect(open).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(screen.getByRole("button", { name: "Fechar menu" }));
    expect(panel).not.toHaveAttribute("open");
    expect(open).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(open);
    await userEvent.click(within(panel).getByRole("link", { name: "Sobre" }));
    expect(panel).not.toHaveAttribute("open");
  });

  it("scrolls to the services section when clicking Serviços on the home page", async () => {
    renderHome();
    await userEvent.click(screen.getAllByRole("link", { name: "Serviços" })[0]);
    expect(document.activeElement?.id).toBe("servicos");
    expect(location.hash).toBe("");
  });

  it("links Serviços to the home section and marks it current on services pages", () => {
    const { container } = render(
      <SiteShell locale="pt-BR" page="services">
        <ContactSection locale="pt-BR" />
      </SiteShell>,
    );
    const link = within(container).getAllByRole("link", {
      name: "Serviços",
    })[0];
    expect(link).toHaveAttribute("href", "/#servicos");
    expect(link).toHaveAttribute("aria-current", "page");
  });
});
