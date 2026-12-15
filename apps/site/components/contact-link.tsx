"use client";

import { Suspense, type ComponentProps } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { withContactAttribution } from "@/lib/contact-attribution";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

function AttributedLink({ href, ...props }: Props) {
  const params = useSearchParams();
  return <Link {...props} href={withContactAttribution(href, params)} />;
}

export function ContactLink(props: Props) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <AttributedLink {...props} />
    </Suspense>
  );
}
