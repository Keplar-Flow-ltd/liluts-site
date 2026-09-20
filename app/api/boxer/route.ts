// app/api/boxer/route.ts — the Box Question bridge (liluts-site)
//
// Standardizes the boxers page as part of onboarding: members seal their
// choice on liluts.xyz/boxers, connect Discord (OAuth identify), and the
// bridge stamps their faction role via the Zed bot — assignment AND switch,
// every act audited to the mod channel. Native Discord onboarding stays the
// mandatory gate; this page is the canonical, richer picker.
//
// Env vars (Vercel project settings — never in the repo):
//   DISCORD_CLIENT_ID       Zed application id (public)
//   DISCORD_CLIENT_SECRET   Dev Portal → OAuth2 → client secret
//   DISCORD_BOT_TOKEN       the Zed bot token (third and final home: .env, console, here)
//   DISCORD_GUILD_ID        liluts guild
//   DISCORD_ROLE_ONE_ID     One-Boxer role
//   DISCORD_ROLE_TWO_ID     Two-Boxer role
//   DISCORD_MOD_AUDIT_CHANNEL (optional) moderator-only channel for audit lines
//
// GET  /api/boxer                  → public config / session state
// GET  /api/boxer?code=&state=     → OAuth callback (sets session, redirects back)
// POST /api/boxer {boxer}          → assign/switch the faction role (audited)

import crypto from "node:crypto";

const DAPI = "https://discord.com/api/v10";
const ENV = process.env;
const CFG = {
  clientId: ENV.DISCORD_CLIENT_ID ?? "",
  clientSecret: ENV.DISCORD_CLIENT_SECRET ?? "",
  botToken: ENV.DISCORD_BOT_TOKEN ?? "",
  guildId: ENV.DISCORD_GUILD_ID ?? "",
  roleOne: ENV.DISCORD_ROLE_ONE_ID ?? "",
  roleTwo: ENV.DISCORD_ROLE_TWO_ID ?? "",
  auditCh: ENV.DISCORD_MOD_AUDIT_CHANNEL ?? "",
};
const configured = Boolean(CFG.clientId && CFG.clientSecret && CFG.botToken && CFG.guildId && CFG.roleOne && CFG.roleTwo);
const SESSION_TTL = 7 * 24 * 3600;

function sign(payload: string): string {
  return crypto.createHmac("sha256", CFG.clientSecret).update(payload).digest("base64url");
}
function makeSession(userId: string): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL;
  const body = `${userId}.${exp}`;
  return `${body}.${sign(body)}`;
}
function readSession(cookie: string | null): string | null {
  if (!cookie) return null;
  const parts = cookie.split(".");
  if (parts.length !== 3) return null;
  const [uid, exp, sig] = parts;
  if (sign(`${uid}.${exp}`) !== sig) return null;
  if (Number(exp) < Math.floor(Date.now() / 1000)) return null;
  return uid;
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

function getCookies(req: Request): Record<string, string> {
  const out: Record<string, string> = {};
  (req.headers.get("cookie") ?? "").split(";").forEach((c) => {
    const i = c.indexOf("=");
    if (i > 0) out[c.slice(0, i).trim()] = c.slice(i + 1).trim();
  });
  return out;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const cookies = getCookies(req);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  // OAuth callback
  if (code) {
    if (!configured) return Response.json({ configured: false }, { status: 503 });
    if (!state || state !== cookies["boxer_oauth_state"]) {
      return Response.json({ error: "state_mismatch" }, { status: 400 });
    }
    const redirectUri = `${url.origin}/api/boxer`;
    const tokRes = await fetch(`${DAPI.replace("v10", "oauth2")}/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: CFG.clientId, client_secret: CFG.clientSecret,
        grant_type: "authorization_code", code, redirect_uri: redirectUri,
      }),
    });
    if (!tokRes.ok) return Response.json({ error: "oauth_exchange_failed" }, { status: 401 });
    const userRes = await fetch(`${DAPI}/users/@me`, {
      headers: { Authorization: `Bearer ${(await tokRes.json()).access_token}` },
    });
    if (!userRes.ok) return Response.json({ error: "identify_failed" }, { status: 401 });
    const user = await userRes.json();
    const res = Response.redirect(`${url.origin}/boxers.html?connected=1`, 302);
    res.headers.append("set-cookie", cookieHeader("boxer_session", makeSession(user.id), SESSION_TTL));
    res.headers.append("set-cookie", cookieHeader("boxer_oauth_state", "", 0));
    return res;
  }

  // Session state / public config
  const uid = readSession(cookies["boxer_session"] ?? null);
  if (!uid || !configured) {
    return Response.json({ configured, clientId: CFG.clientId || null });
  }
  const mem = await dapi("GET", `/guilds/${CFG.guildId}/members/${uid}`, `Bot ${CFG.botToken}`);
  if (mem.status === 404) {
    return Response.json({ configured, clientId: CFG.clientId, connected: true, member: false });
  }
  if (mem.status !== 200) {
    return Response.json({ configured, connected: true, error: `member_read_${mem.status}` }, { status: 502 });
  }
  const roles: string[] = mem.data.roles ?? [];
  const boxer = roles.includes(CFG.roleOne) ? "one" : roles.includes(CFG.roleTwo) ? "two" : null;
  return Response.json({
    configured, clientId: CFG.clientId, connected: true, member: true,
    username: mem.data.user?.username ?? null, boxer,
    nickname: mem.data.nick ?? null,
  });
}

export async function POST(req: Request) {
  if (!configured) return Response.json({ configured: false, error: "bridge_not_configured" }, { status: 503 });
  const cookies = getCookies(req);
  const uid = readSession(cookies["boxer_session"] ?? null);
  if (!uid) return Response.json({ error: "not_connected" }, { status: 401 });

  let body: { boxer?: string };
  try { body = await req.json(); } catch { return Response.json({ error: "bad_body" }, { status: 400 }); }
  const boxer = body.boxer;
  if (boxer !== "one" && boxer !== "two") return Response.json({ error: "bad_boxer" }, { status: 400 });
  const roleId = boxer === "one" ? CFG.roleOne : CFG.roleTwo;
  const otherId = boxer === "one" ? CFG.roleTwo : CFG.roleOne;

  const mem = await dapi("GET", `/guilds/${CFG.guildId}/members/${uid}`, `Bot ${CFG.botToken}`);
  if (mem.status === 404) {
    return Response.json({ error: "not_a_member", invite: "https://discord.gg/liluts" }, { status: 404 });
  }
  if (mem.status !== 200) return Response.json({ error: `member_read_${mem.status}` }, { status: 502 });
  const username = mem.data.user?.username ?? uid;
  const had: string[] = mem.data.roles ?? [];
  const current = had.includes(CFG.roleOne) ? "one" : had.includes(CFG.roleTwo) ? "two" : null;

  const put = await dapi("PUT", `/guilds/${CFG.guildId}/members/${uid}/roles/${roleId}`, `Bot ${CFG.botToken}`);
  if (put.status !== 204) {
    // 403 = the bot's Manage Roles toggle/position still pending server-side
    return Response.json({ error: put.status === 403 ? "bot_permissions_pending" : `assign_${put.status}` }, { status: 502 });
  }
  if (had.includes(otherId)) {
    await dapi("DELETE", `/guilds/${CFG.guildId}/members/${uid}/roles/${otherId}`, `Bot ${CFG.botToken}`);
  }
  if (CFG.auditCh) {
    const verb = current === boxer ? "re-affirmed" : current ? "switched" : "stamped";
    const from = current ? ` (${current} → ${boxer})` : "";
    await dapi("POST", `/channels/${CFG.auditCh}/messages`, `Bot ${CFG.botToken}`, {
      content: `Box Question: **${username}** ${verb} their tag${from} — via liluts.xyz/boxers.`,
    }).catch(() => {});
  }
  return Response.json({ ok: true, boxer, previous: current, username });
}
