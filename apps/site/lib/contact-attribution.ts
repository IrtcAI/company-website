const attributionKeys = ["utm_source", "utm_medium", "utm_campaign"] as const;
type AttributionKey = (typeof attributionKeys)[number];

export function readContactAttribution(value: unknown) {
  const campaign: Partial<Record<AttributionKey, string>> = {};
  if (!value || typeof value !== "object") return campaign;

  for (const key of attributionKeys) {
    const entry =
      value instanceof URLSearchParams
        ? value.get(key)
        : (value as Record<string, unknown>)[key];
    if (
      typeof entry === "string" &&
      entry.length <= 64 &&
      /^[a-z0-9]/i.test(entry) &&
      !/[^a-z0-9_.-]/i.test(entry) &&
      !/^\d+$/.test(entry)
    ) {
      campaign[key] = entry;
    }
  }
  return campaign;
}

export function withContactAttribution(
  href: string,
  search: URLSearchParams | null,
) {
  const [path, query] = href.split("?");
  const params = new URLSearchParams(query);
  for (const [key, value] of Object.entries(readContactAttribution(search))) {
    params.set(key, value);
  }
  const next = params.toString();
  return next ? `${path}?${next}` : path;
}
