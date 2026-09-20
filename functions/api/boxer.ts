// functions/api/boxer.ts — the Box Question bridge as a Cloudflare Pages
// Function (Workers runtime: WebCrypto, no node:crypto).
//
// Serves /api/boxer on Cloudflare Pages:
//   GET  ?code=&state=  → OAuth callback (sets HMAC session, redirects back)
//   GET                 → public config / session state
//   POST {boxer}        → assign/switch the faction role via the Zed bot (audited)
//
// Env vars (Pages → Settings → Environment variables — never in the repo):
//   DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET, DISCORD_BOT_TOKEN,
//   DISCORD_GUILD_ID, DISCORD_ROLE_ONE_ID, DISCORD_ROLE_TWO_ID,
//   DISCORD_MOD_AUDIT_CHANNEL (optional)

const DAPI = "https://discord.com/api/v10";
const SESSION_TTL = 7 * 24 * 3600;

interface Ctx {
  env: Record<string, string>;
  request: Request;
}

function cfg(env: Record<string, string>) {
  return {
    clientId: env.DISCORD_CLIENT_ID ?? "",
    clientSecret: env.DISCORD_CLIENT_SECRET ?? "",
    botToken: env.DISCORD_BOT_TOKEN ?? "",
    guildId: env.DISCORD_GUILD_ID ?? "",
    roleOne: env.DISCORD_ROLE_ONE_ID ?? "",
    roleTwo: env.DISCORD_ROLE_TWO_ID ?? "",
    auditCh: env.DISCORD_MOD_AUDIT_CHANNEL ?? "",
  };
}

function b64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(secret: string, payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return b64url(new Uint8Array(sig));
}

async function makeSession(userId: string, secret: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL;
  const body = `${userId}.${exp}`;
  return `${body}.${await hmac(secret, body)}`;
}

async function readSession(cookie: string | null, secret: string): Promise<string | null> {
  if (!cookie) return null;
  const parts = cookie.split(".");
  if (parts.length !== 3) return null;
  const [uid, exp, sig] = parts;
  if (await hmac(secret, `${uid}.${exp}`) !== sig) return null;
  if (Number(exp) < Math.floor(Date.now() / 1000)) return null;
  return uid;
}

function getCookies(req: Request): Record<string, string> {
  const out: Record<string, string> = {};
  (req.headers.get("cookie") ?? "").split(";").forEach((c) => {
    const i = c.indexOf("=");
    if (i > 0) out[c.slice(0, i).trim()] = c.slice(i + 1).trim();
  });
  return out;
}

function cookieHeader(name: string, value: string, maxAge: number): string {
  return `${name}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;
}

async function dapi(method: string, path: string, auth: string, body?: unknown) {
  const r = await fetch(`${DAPI}${path}`, {
    method,
    headers: { Authorization: auth, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  return { status: r.status, data: text ? JSON.parse(text) : {} };
}

export const onRequestGet = async (ctx: Ctx) => {
  const c = cfg(ctx.env);
  const configured = Boolean(c.clientId && c.clientSecret && c.botToken && c.guildId && c.roleOne && c.roleTwo);
  const url = new URL(ctx.request.url);
  const cookies = getCookies(ctx.request);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  if (code) {
    if (!configured) return Response.json({ configured: false }, { status: 503 });
    if (!state || state !== cookies["boxer_oauth_state"]) {
      return Response.json({ error: "state_mismatch" }, { status: 400 });
    }
    const redirectUri = `${url.origin}/api/boxer`;
    const tokRes = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: c.clientId, client_secret: c.clientSecret,
        grant_type: "authorization_code", code, redirect_uri: redirectUri,
      }),
    });
    if (!tokRes.ok) return Response.json({ error: "oauth_exchange_failed" }, { status: 401 });
    const userRes = await fetch(`${DAPI}/users/@me`, {
      headers: { Authorization: `Bearer ${(await tokRes.json()).access_token}` },
    });
    if (!userRes.ok) return Response.json({ error: "identify_failed" }, { status: 401 });
    const user = await userRes.json();
    const res = new Response(null, { status: 302, headers: { Location: `${url.origin}/boxers.html?connected=1` } });
    res.headers.append("set-cookie", cookieHeader("boxer_session", await makeSession(user.id, c.clientSecret), SESSION_TTL));
    res.headers.append("set-cookie", cookieHeader("boxer_oauth_state", "", 0));
    return res;
  }

  const uid = await readSession(cookies["boxer_session"] ?? null, c.clientSecret);
  if (!uid || !configured) {
    return Response.json({ configured, clientId: c.clientId || null });
  }
  const mem = await dapi("GET", `/guilds/${c.guildId}/members/${uid}`, `Bot ${c.botToken}`);
  if (mem.status === 404) {
    return Response.json({ configured, clientId: c.clientId, connected: true, member: false });
  }
  if (mem.status !== 200) {
    return Response.json({ configured, connected: true, error: `member_read_${mem.status}` }, { status: 502 });
  }
  const roles: string[] = mem.data.roles ?? [];
  const boxer = roles.includes(c.roleOne) ? "one" : roles.includes(c.roleTwo) ? "two" : null;
  return Response.json({
    configured, clientId: c.clientId, connected: true, member: true,
    username: mem.data.user?.username ?? null, boxer,
  });
};

export const onRequestPost = async (ctx: Ctx) => {
  const c = cfg(ctx.env);
  const configured = Boolean(c.clientId && c.clientSecret && c.botToken && c.guildId && c.roleOne && c.roleTwo);
  if (!configured) return Response.json({ configured: false, error: "bridge_not_configured" }, { status: 503 });
  const uid = await readSession(getCookies(ctx.request)["boxer_session"] ?? null, c.clientSecret);
  if (!uid) return Response.json({ error: "not_connected" }, { status: 401 });

  let body: { boxer?: string };
  try { body = await ctx.request.json(); } catch { return Response.json({ error: "bad_body" }, { status: 400 }); }
  const boxer = body.boxer;
  if (boxer !== "one" && boxer !== "two") return Response.json({ error: "bad_boxer" }, { status: 400 });
  const roleId = boxer === "one" ? c.roleOne : c.roleTwo;
  const otherId = boxer === "one" ? c.roleTwo : c.roleOne;

  const mem = await dapi("GET", `/guilds/${c.guildId}/members/${uid}`, `Bot ${c.botToken}`);
  if (mem.status === 404) {
    return Response.json({ error: "not_a_member", invite: "https://discord.gg/liluts" }, { status: 404 });
  }
  if (mem.status !== 200) return Response.json({ error: `member_read_${mem.status}` }, { status: 502 });
  const username = mem.data.user?.username ?? uid;
  const had: string[] = mem.data.roles ?? [];
  const current = had.includes(c.roleOne) ? "one" : had.includes(c.roleTwo) ? "two" : null;

  const put = await dapi("PUT", `/guilds/${c.guildId}/members/${uid}/roles/${roleId}`, `Bot ${c.botToken}`);
  if (put.status !== 204) {
    return Response.json(
      { error: put.status === 403 ? "bot_permissions_pending" : `assign_${put.status}` }, { status: 502 });
  }
  if (had.includes(otherId)) {
    await dapi("DELETE", `/guilds/${c.guildId}/members/${uid}/roles/${otherId}`, `Bot ${c.botToken}`);
  }
  if (c.auditCh) {
    const verb = current === boxer ? "re-affirmed" : current ? "switched" : "stamped";
    const from = current ? ` (${current} → ${boxer})` : "";
    await dapi("POST", `/channels/${c.auditCh}/messages`, `Bot ${c.botToken}`, {
      content: `Box Question: **${username}** ${verb} their tag${from} — via liluts.xyz/boxers.`,
    }).catch(() => {});
  }
  return Response.json({ ok: true, boxer, previous: current, username });
};
