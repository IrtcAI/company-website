// Metricool's tracker reads the full page URL and referrer itself, so a visit is
// only sent when every query parameter is a known campaign or click id whose
// value cannot carry free text (e-mails, names, form input).
const campaignKeys = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
]);
const clickIdKeys = new Set([
  "fbclid",
  "gclid",
  "gbraid",
  "wbraid",
  "msclkid",
  "li_fat_id",
  "igshid",
  "ttclid",
]);

const campaignValue = (value: string) =>
  value.length <= 64 &&
  /^[a-z0-9]/i.test(value) &&
  !/[^a-z0-9_.-]/i.test(value) &&
  !/^\d+$/.test(value);

const clickIdValue = (value: string) => /^[\w.-]{1,256}$/.test(value);

export function isTrackableSearch(search: string) {
  if (!search || search === "?") return true;
  const params = new URLSearchParams(search);
  for (const [key, value] of params) {
    const allowed = campaignKeys.has(key)
      ? campaignValue(value)
      : clickIdKeys.has(key) && clickIdValue(value);
    if (!allowed) return false;
  }
  return true;
}

export function isTrackableUrl(href: string) {
  if (!href) return true;
  try {
    const url = new URL(href);
    return !url.hash && isTrackableSearch(url.search);
  } catch {
    return false;
  }
}
