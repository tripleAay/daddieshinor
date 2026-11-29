
import { decode } from "he";

export function decodeHtml(
  value?: string | null
): string {
  return decode(value ?? "");
}

export function cleanText(
  value?: string | null
): string {
  return decodeHtml(
    (value ?? "").replace(/<[^>]*>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

export function cleanExcerpt(
  value?: string | null,
  maxLength = 180
): string {
  const text = cleanText(value);

  if (text.length <= maxLength) {
    return text;
  }

  const truncated = text.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");

  return (
    (lastSpace > 0
      ? truncated.slice(0, lastSpace)
      : truncated) + "…"
  );
}