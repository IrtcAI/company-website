// @vitest-environment-options {"url":"https://irtc.com.br/"}
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AnalyticsConsent,
  ConsentSettings,
} from "@/components/analytics-consent";
import { CONSENT_KEY } from "@/lib/analytics";

const tracker = vi.hoisted(() => ({ send: vi.fn(), path: "/" }));

vi.mock("next/web-vitals", () => ({ useReportWebVitals: () => {} }));
vi.mock("next/navigation", () => ({ usePathname: () => tracker.path }));
vi.mock("next/script", async () => {
  const { useEffect } = await import("react");
  return {
    default: function ScriptMock({ onReady }: { onReady: () => void }) {
      useEffect(() => {
        onReady();
      }, [onReady]);
      return <span data-testid="metricool-script" />;
    },
  };
});

const labels = {
  text: "Medição de visitas",
  accept: "Aceitar",
  decline: "Recusar",
  policy: "Política de privacidade",
  policyHref: "/privacidade#cookies",
};

function subject() {
  return (
    <>
      <ConsentSettings>Privacidade</ConsentSettings>
      <AnalyticsConsent labels={labels} />
    </>
  );
}

describe("Metricool visit tracking", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    localStorage.clear();
    tracker.send.mockReset();
    tracker.path = "/";
    history.replaceState(null, "", "/");
  });

  it("only counts consented page views and stops immediately after withdrawal", async () => {
    vi.stubGlobal("beTracker", { t: tracker.send });
    vi.useFakeTimers();
    const view = render(subject());
    expect(screen.queryByTestId("metricool-script")).toBeNull();
    expect(tracker.send).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1600));
    vi.useRealTimers();
    await userEvent.click(screen.getByRole("button", { name: "Aceitar" }));
    expect(tracker.send).toHaveBeenCalledTimes(1);

    tracker.path = "/en";
    history.replaceState(null, "", "/en");
    view.rerender(subject());
    expect(tracker.send).toHaveBeenCalledTimes(2);

    await userEvent.click(screen.getByRole("button", { name: "Privacidade" }));
    await userEvent.click(screen.getByRole("button", { name: "Recusar" }));

    expect(screen.queryByTestId("metricool-script")).toBeNull();
    tracker.path = "/es";
    view.rerender(subject());
    expect(tracker.send).toHaveBeenCalledTimes(2);
  });

  it("does not call the tracker on URLs with query strings", () => {
    vi.stubGlobal("beTracker", { t: tracker.send });
    localStorage.setItem(CONSENT_KEY, "granted");
    history.replaceState(null, "", "/?test=value");
    vi.useFakeTimers();
    render(subject());
    act(() => vi.advanceTimersByTime(10));

    expect(screen.getByTestId("metricool-script")).toBeInTheDocument();
    expect(tracker.send).not.toHaveBeenCalled();
  });
});
