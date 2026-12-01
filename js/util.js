/**
 * Shared helpers for the portfolio renderer.
 * Text is escaped before it is written as HTML. **bold** marks are then
 * turned into <strong>, matching the original leadership copy.
 */

export const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const formatInline = (value) =>
  escapeHtml(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

export const contentUrl = (base) => {
  const prefix = base || "./";
  return new URL("content.json", new URL(prefix, document.baseURI));
};

export const resolveHref = (href, base) => {
  const value = String(href ?? "");
  if (
    value === "" ||
    value.startsWith("#") ||
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("mailto:") ||
    value.startsWith("tel:") ||
    value.startsWith("/")
  ) {
    return value;
  }
  return `${base || "./"}${value}`;
};

export const setText = (root, selector, value) => {
  const el = root.querySelector(selector);
  if (el) {
    el.textContent = value ?? "";
  }
  return el;
};

export const utf8ToBase64 = (text) => {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
};

export const base64ToUtf8 = (b64) => {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
};
