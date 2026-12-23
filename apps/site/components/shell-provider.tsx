"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  MouseEvent,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/content";
import type { ToastLabels } from "@/lib/toast";
import {
  AccessibilityToolbar,
  type AccessibilityLabels,
} from "./accessibility-toolbar";
import { AnalyticsConsent, type ConsentLabels } from "./analytics-consent";
import { Toaster } from "./toaster";
import type { IrisLabels } from "./iris";

const Iris = dynamic(() => import("./iris"));

type Shell = {
  locale: Locale;
  paused: boolean;
  setPaused: (paused: boolean) => void;
  openIris: (event: MouseEvent<HTMLElement>) => void;
};

export const ShellContext = createContext<Shell>({
  locale: "pt-BR",
  paused: false,
  setPaused: () => {},
  openIris: () => {},
});

export function useShell() {
  return useContext(ShellContext);
}

export function IrisButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { openIris } = useShell();
  return (
    <button type="button" className={className} onClick={openIris}>
      {children}
    </button>
  );
}

export function BackToTop({ children }: { children: ReactNode }) {
  function backToTop(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "instant"
      : "smooth";
    window.scrollTo({ top: 0, behavior });
    document.getElementById("conteudo")?.focus({ preventScroll: true });
  }

  return (
    <a href="#conteudo" onClick={backToTop}>
      {children}
    </a>
  );
}

export function ShellProvider({
  locale,
  launcherLabel,
  showLauncher = true,
  consent,
  toastLabels,
  accessibilityLabels,
  irisLabels,
  contactSending,
  children,
}: {
  locale: Locale;
  launcherLabel: string;
  showLauncher?: boolean;
  consent: ConsentLabels;
  toastLabels: ToastLabels;
  accessibilityLabels: AccessibilityLabels;
  irisLabels: IrisLabels;
  contactSending: string;
  children: ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const launcher = useRef<HTMLButtonElement>(null);
  const chatTrigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            reveal.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => reveal.observe(element));

    return () => reveal.disconnect();
  }, [locale]);

  function openIris(event: MouseEvent<HTMLElement>) {
    chatTrigger.current = event.currentTarget;
    setChatOpen(true);
    trackEvent("iris_open");
  }

  return (
    <ShellContext.Provider value={{ locale, paused, setPaused, openIris }}>
      <div className={paused ? "site motion-paused" : "site"}>
        {children}
        <AnalyticsConsent labels={consent} />
        <Toaster labels={toastLabels} />
        <AccessibilityToolbar
          labels={accessibilityLabels}
          paused={paused}
          onPausedChange={setPaused}
        />
        {showLauncher && (
          <button
            ref={launcher}
            className="iris-launcher"
            onClick={openIris}
            aria-haspopup="dialog"
            aria-expanded={chatOpen}
          >
            <Sparkles className="iris-spark" aria-hidden="true" />
            <span className="iris-launcher-label">
              <span>{launcherLabel}</span>
            </span>
            <MessageCircle className="iris-launcher-chat" aria-hidden="true" />
          </button>
        )}
        {chatOpen ? (
          <Iris
            locale={locale}
            onClose={() => {
              setChatOpen(false);
              (chatTrigger.current || launcher.current)?.focus();
            }}
            labels={irisLabels}
            contactSending={contactSending}
          />
        ) : null}
      </div>
    </ShellContext.Provider>
  );
}
