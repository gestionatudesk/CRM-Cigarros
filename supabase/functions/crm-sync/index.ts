import { createClient } from "npm:@supabase/supabase-js@2";

const projectUrl = Deno.env.get("SUPABASE_URL")!;
const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
const secretKey = secretKeys.default;
if (!projectUrl || !secretKey) throw new Error("Supabase server credentials are not configured.");
const admin = createClient(projectUrl, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json; charset=utf-8",
};
const allowedCollections = new Set(["venta", "cli", "prod", "mov", "compra", "cfg", "gasto", "repo"]);
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: corsHeaders });
const hex = (bytes: Uint8Array) => Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
async function sha256(value: string) {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))));
}
function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return hex(bytes);
}
async function getSession(req: Request) {
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  const tokenHash = await sha256(token);
  const { data, error } = await admin.from("crm_sessions").select("username,expires_at").eq("token_hash", tokenHash).maybeSingle();
  if (error || !data || new Date(data.expires_at).getTime() <= Date.now()) {
    if (data) await admin.from("crm_sessions").delete().eq("token_hash", tokenHash);
    return null;
  }
  return { username: data.username, tokenHash };
}
async function cleanRecord(collection: string, record: Record<string, unknown>) {
  const copy = structuredClone(record);
  if (collection === "cfg" && copy.id === "users" && Array.isArray(copy.list)) {
    copy.list = copy.list.map((user: Record<string, unknown>) => {
      const safe = { ...user };
      delete safe.pw;
      return safe;
    });
  }
  return copy;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
  const action = String(body.action || "");

  try {
    if (action === "login") {
      const username = String(body.username || "").trim().toLowerCase();
      const password = String(body.password || "");
      if (!username || !password) return json({ error: "Usuario y clave son obligatorios." }, 400);

      const { data: config, error: configError } = await admin
        .from("crm_records").select("data").eq("collection", "cfg").eq("record_id", "users").eq("deleted", false).maybeSingle();
      if (configError) throw configError;
      const users = Array.isArray(config?.data?.list) ? config.data.list : [];
      const user = users.find((item: Record<string, unknown>) => String(item.u || "").toLowerCase() === username);
      if (!user || user.on === false) return json({ error: "Usuario o clave incorrectos." }, 401);
      const expected = String(user.h || "");
      const actual = await sha256("crm-cig-v1:" + password);
      if (!expected || actual !== expected) return json({ error: "Usuario o clave incorrectos." }, 401);

      const token = randomToken();
      const tokenHash = await sha256(token);
      const remember = body.remember === true;
      const expiresAt = new Date(Date.now() + (remember ? 3 : 1) * 24 * 60 * 60 * 1000).toISOString();
      const { error: sessionError } = await admin.from("crm_sessions").insert({
        token_hash: tokenHash, username, expires_at: expiresAt,
      });
      if (sessionError) throw sessionError;
      const safeUser = { u: user.u, n: user.n, role: user.role, on: user.on !== false };
      return json({ token, expiresAt, user: safeUser });
    }

    const session = await getSession(req);
    if (!session) return json({ error: "Sesión vencida o no autorizada. Inicia sesión nuevamente." }, 401);

    if (action === "snapshot") {
      const [{ data: records, error: recordsError }, { data: state, error: stateError }] = await Promise.all([
        admin.from("crm_records").select("collection,record_id,data,updated_at").eq("deleted", false).order("updated_at", { ascending: true }).limit(5000),
        admin.from("crm_state").select("tomb,alias,published_at").eq("id", 1).single(),
      ]);
      if (recordsError) throw recordsError;
      if (stateError) throw stateError;
      const collections: Record<string, unknown[]> = {};
      for (const key of allowedCollections) collections[key] = [];
      for (const row of records || []) {
        if (allowedCollections.has(row.collection)) collections[row.collection].push(row.data);
      }
      return json({ collections, tomb: state.tomb || [], alias: state.alias || {}, published_at: state.published_at });
    }

    if (action === "upsert") {
      const collection = String(body.collection || "");
      const record = body.record as Record<string, unknown> | undefined;
      if (!allowedCollections.has(collection) || !record || !record.id) return json({ error: "Registro inválido." }, 400);
      const safe = await cleanRecord(collection, record);
      const updatedAt = Number(safe.u) || Date.now();
      const { error } = await admin.from("crm_records").upsert({
        collection, record_id: String(safe.id), data: safe, updated_at: updatedAt, deleted: false,
      }, { onConflict: "collection,record_id" });
      if (error) throw error;
      return json({ ok: true, id: String(safe.id), updated_at: updatedAt });
    }

    if (action === "delete") {
      const collection = String(body.collection || "");
      const recordId = String(body.id || "");
      if (!allowedCollections.has(collection) || !recordId) return json({ error: "Eliminación inválida." }, 400);
      const { error } = await admin.from("crm_records").update({ deleted: true, updated_at: Date.now() })
        .eq("collection", collection).eq("record_id", recordId);
      if (error) throw error;
      const { error: tombError } = await admin.rpc("crm_add_tombstone", { p_id: recordId });
      if (tombError) throw tombError;
      return json({ ok: true, id: recordId });
    }

    if (action === "merge_state") {
      const tomb = Array.isArray(body.tomb) ? body.tomb.map(String) : [];
      const alias = body.alias && typeof body.alias === "object" ? body.alias as Record<string, unknown> : {};
      const { data: current, error: readError } = await admin.from("crm_state").select("tomb,alias").eq("id", 1).single();
      if (readError) throw readError;
      const mergedTomb = [...new Set([...(current.tomb || []), ...tomb])];
      const mergedAlias = { ...(current.alias || {}), ...alias };
      const { error } = await admin.from("crm_state").update({
        tomb: mergedTomb, alias: mergedAlias, published_at: new Date().toISOString(),
      }).eq("id", 1);
      if (error) throw error;
      return json({ ok: true, tomb: mergedTomb.length, aliases: Object.keys(mergedAlias).length });
    }

    if (action === "logout") {
      const { error } = await admin.from("crm_sessions").delete().eq("token_hash", session.tokenHash);
      if (error) throw error;
      return json({ ok: true });
    }

    return json({ error: "Acción desconocida." }, 400);
  } catch (error) {
    console.error("crm-sync error", error);
    return json({ error: "No se pudo completar la operación de sincronización." }, 500);
  }
});
