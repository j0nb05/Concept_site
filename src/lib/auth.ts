const COOKIE_NAME = "concept_auth";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

function getSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET env var is required");
  return secret;
}

async function sign(payload: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payload)
  );
  const sigHex = Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `${payload}.${sigHex}`;
}

async function verify(token: string, secret: string): Promise<string | null> {
  const lastDot = token.lastIndexOf(".");
  if (lastDot === -1) return null;
  const payload = token.substring(0, lastDot);
  const expected = await sign(payload, secret);
  if (token !== expected) return null;
  return payload;
}

export async function createAuthToken(): Promise<{
  cookie: string;
  value: string;
}> {
  const secret = getSecret();
  const payload = JSON.stringify({
    authenticated: true,
    exp: Date.now() + COOKIE_MAX_AGE * 1000,
  });
  const token = await sign(payload, secret);
  const cookie = `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${COOKIE_MAX_AGE}`;
  return { cookie, value: token };
}

export async function verifyAuthToken(token: string): Promise<boolean> {
  const secret = getSecret();
  const payload = await verify(token, secret);
  if (!payload) return false;
  try {
    const data = JSON.parse(payload);
    if (!data.authenticated) return false;
    if (data.exp && data.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}

export function getPasswordFromEnv(): string {
  const pw = process.env.REVIEW_PASSWORD;
  if (!pw) throw new Error("REVIEW_PASSWORD env var is required");
  return pw;
}

export { COOKIE_NAME };
