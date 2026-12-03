import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.8";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number, body: Record<string, unknown>) => new Response(JSON.stringify(body), {
  status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" },
});
const isAdmin = (user: { app_metadata?: Record<string, unknown> }) =>
  user.app_metadata?.astari_admin === true || user.app_metadata?.astari_admin === "true";

/** Uses a server-only client. Every mutation rechecks the caller with Auth. */
export function createAccountHandler(client: SupabaseClient) {
  return async (request: Request): Promise<Response> => {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return reply(405, { error: "Use POST for account management." });
    const token = request.headers.get("Authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];
    if (!token) return reply(401, { error: "Sign in again before managing accounts." });
    try {
      const caller = await client.auth.getUser(token);
      if (caller.error || !caller.data.user || caller.data.user.is_anonymous) return reply(401, { error: "Your session could not be verified. Sign in again." });
      // Fetches current app_metadata from Auth; neither user_metadata nor a stale JWT can grant access.
      if (!isAdmin(caller.data.user)) return reply(403, { error: "Administrator access required." });
      const raw = await request.text();
      if (raw.length > 8192) return reply(413, { error: "Account request is too large." });
      let body;
      try { body = JSON.parse(raw); } catch { return reply(400, { error: "Invalid account request." }); }
      if (!body || typeof body !== "object" || Array.isArray(body)) return reply(400, { error: "Invalid account request." });
      const { action, userId } = body;
      if (typeof userId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)) return reply(400, { error: "Choose a valid account." });
      const fields: Record<string, string[]> = {
        details: ["action", "userId", "displayName", "email"],
        password: ["action", "userId", "password"],
        delete: ["action", "userId", "confirmation"],
      };
      if (!Object.hasOwn(fields, action) || Object.keys(body).some(key => !fields[action].includes(key))) return reply(400, { error: "Unsupported account action or fields." });
      if (action === "details" && (typeof body.displayName !== "string" || !body.displayName.trim() || body.displayName.trim().length > 80 || typeof body.email !== "string" || body.email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim()))) return reply(400, { error: "Enter a display name (1–80 characters) and a valid email." });
      if (action === "password" && (typeof body.password !== "string" || body.password.length < 8 || body.password.length > 128)) return reply(400, { error: "Use a new password of 8–128 characters." });
      const target = await client.auth.admin.getUserById(userId);
      if (target.error || !target.data.user) return reply(404, { error: "This account no longer exists. Refresh the account list." });
      const user = target.data.user;
      if (isAdmin(user) && user.id !== caller.data.user.id) return reply(403, { error: "Other administrator accounts cannot be edited here." });
      if (action === "delete") {
        if (user.id === caller.data.user.id || isAdmin(user)) return reply(403, { error: "Administrator accounts cannot be deleted here." });
        if (typeof body.confirmation !== "string" || body.confirmation !== (user.email || user.id)) return reply(400, { error: "Type the account's current email exactly to confirm deletion." });
        const deleted = await client.auth.admin.deleteUser(userId);
        if (deleted.error) return reply(400, { error: deleted.error.message });
        // Campaign rows reference auth.users with ON DELETE CASCADE.
        return reply(200, { ok: true, message: "Account and associated campaign data deleted." });
      }
      if (action === "password") {
        const changed = await client.auth.admin.updateUserById(userId, { password: body.password });
        if (changed.error) return reply(400, { error: changed.error.message });
        return reply(200, { ok: true, message: "New password saved. The user can sign in with it now." });
      }
      const displayName = body.displayName.trim(), email = body.email.trim();
      const changed = await client.auth.admin.updateUserById(userId, {
        ...(email.toLowerCase() !== user.email?.toLowerCase() ? { email } : {}),
        user_metadata: { ...user.user_metadata, display_name: displayName },
      });
      if (changed.error) return reply(400, { error: changed.error.message });
      const membership = await client.from("astari_members").update({ display_name: displayName }).eq("user_id", userId);
      if (membership.error) return reply(200, { ok: true, warning: "Sign-in details were saved, but the campaign display name could not sync. Save details again to retry." });
      return reply(200, { ok: true, message: "Account details saved." });
    } catch {
      // Never log request bodies, passwords, credentials or tokens.
      return reply(500, { error: "Account management is temporarily unavailable. Refresh the account list before retrying." });
    }
  };
}
