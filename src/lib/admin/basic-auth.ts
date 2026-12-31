/** Email and password from an `Authorization: Basic …` header, or null when absent or malformed. */
export function parseBasicAuth(header: string | null): { email: string; password: string } | null {
  if (!header) return null;
  const match = /^Basic\s+([A-Za-z0-9+/=]+)\s*$/i.exec(header);
  if (!match) return null;
  let decoded: string;
  try {
    decoded = Buffer.from(match[1], "base64").toString("utf8");
  } catch {
    return null;
  }
  const colon = decoded.indexOf(":");
  if (colon < 0) return null;
  const email = decoded.slice(0, colon).trim().toLowerCase().slice(0, 200);
  const password = decoded.slice(colon + 1).slice(0, 500);
  if (!email || !password) return null;
  return { email, password };
}
