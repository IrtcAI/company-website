import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContactCta } from "@/components/contact-cta";
import { ContactLink } from "@/components/contact-link";

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

describe("service contact attribution", () => {
  it.each([
    ["/", "/contato?servico=integrations"],
    [
      "/?utm_source=google&utm_campaign=aws_para&utm_medium=spoof%0A&gclid=not-copied",
      "/contato?servico=integrations&utm_source=google&utm_campaign=aws_para",
    ],
  ])("keeps the same safe contact URL from both CTAs at %s", (route, href) => {
    window.history.replaceState(null, "", route);
    try {
      render(
        <>
          <ContactLink href="/contato?servico=integrations">Hero</ContactLink>
          <ContactCta locale="pt-BR" service="integrations" action="Footer" />
        </>,
      );
      expect(screen.getByRole("link", { name: "Hero" })).toHaveAttribute(
        "href",
        href,
      );
      expect(screen.getByRole("link", { name: "Footer" })).toHaveAttribute(
        "href",
        href,
      );
    } finally {
      window.history.replaceState(null, "", "/");
    }
  });
});
