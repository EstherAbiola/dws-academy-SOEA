/**
 * Remembers where a visitor was going when the site asked them to sign up or log in,
 * so they land back there afterwards (for example the free class, ready to start).
 * Kept in localStorage because the email-verification link can open in a new tab.
 */
const KEY = "soea:after-login";
const MAX_AGE = 24 * 60 * 60 * 1000;

export function rememberAfterLogin(path: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ path, at: Date.now() }));
  } catch {
    /* storage unavailable: the visitor just lands on the usual page */
  }
}

/** The remembered page, if any (only same-site paths, and only for a day). Clears it. */
export function takeAfterLogin(): string | null {
  try {
    const raw = localStorage.getItem(KEY);
    localStorage.removeItem(KEY);
    if (!raw) return null;
    const { path, at } = JSON.parse(raw);
    if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) return null;
    if (Date.now() - Number(at) > MAX_AGE) return null;
    return path;
  } catch {
    return null;
  }
}
