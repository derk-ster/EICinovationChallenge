import "server-only";
import type { OfficerRole } from "@/lib/domain/types";
import { hashPassword } from "./crypto";
import { backend } from "./env";
import { getStore } from "./store";
import { findLocalOfficerByEmail, upsertLocalOfficer } from "./store/local";
import { supabaseAdmin } from "./store/supabase";

/**
 * Officer account management for administrators (replaces the CLI for day-to-day use).
 * Supabase: creates a confirmed Supabase Auth user with the temporary password and
 * links the officer row to it. Local: stores a scrypt hash.
 */

export type OfficerResult = { ok: true } | { ok: false; error: string };

export async function addOfficer(input: {
  email: string;
  displayName: string;
  role: OfficerRole;
  /** Optional when a login already exists (for example one created in the Supabase dashboard). */
  password?: string;
  addedBy: string;
}): Promise<OfficerResult> {
  const email = input.email.toLowerCase();
  if (backend() === "local") {
    if (!input.password) return { ok: false, error: "Set a temporary password." };
    await upsertLocalOfficer({
      email,
      displayName: input.displayName,
      role: input.role,
      active: true,
      passwordHash: await hashPassword(input.password),
    });
  } else {
    const sb = supabaseAdmin();
    const { data: existing } = await sb.from("officers").select("id").eq("email", email).maybeSingle();
    if (existing) return { ok: false, error: "That email is already an officer. Change their role or reactivate them in the list instead." };
    let userId: string | null = null;
    if (!input.password) {
      // No password given: link a login that already exists and leave its password alone.
      userId = await findAuthUserId(email);
      if (!userId)
        return { ok: false, error: "No login exists for that email yet. Set a temporary password to create one." };
      const conf = await sb.auth.admin.updateUserById(userId, { email_confirm: true });
      if (conf.error) return { ok: false, error: `Couldn’t confirm the existing login: ${conf.error.message}` };
    }
    const created = input.password
      ? await sb.auth.admin.createUser({ email, password: input.password, email_confirm: true })
      : null;
    if (created) userId = created.data.user?.id ?? null;
    if (created?.error) {
      if (!/already|registered|exists/i.test(created.error.message))
        return { ok: false, error: `Supabase couldn’t create the login: ${created.error.message}` };
      // A login already exists for this email (for example a student account): link it and set the password.
      userId = await findAuthUserId(email);
      if (!userId) return { ok: false, error: "A login exists for that email but couldn’t be found. Try again." };
      const upd = await sb.auth.admin.updateUserById(userId, { password: input.password, email_confirm: true });
      if (upd.error) return { ok: false, error: `Couldn’t update the existing login: ${upd.error.message}` };
    }
    const { error } = await sb
      .from("officers")
      .insert({ email, display_name: input.displayName, role: input.role, active: true, user_id: userId });
    if (error) return { ok: false, error: `Couldn’t save the officer: ${error.message}` };
  }
  await getStore().audit({ officerId: input.addedBy, action: "officer.add", target: email, details: { role: input.role } });
  return { ok: true };
}

async function findAuthUserId(email: string): Promise<string | null> {
  const sb = supabaseAdmin();
  for (let page = 1; page <= 20; page++) {
    const { data, error } = await sb.auth.admin.listUsers({ page, perPage: 200 });
    if (error || !data.users.length) return null;
    const hit = data.users.find((u) => u.email?.toLowerCase() === email);
    if (hit) return hit.id;
  }
  return null;
}

export async function updateOfficer(input: {
  id: string;
  role?: OfficerRole;
  active?: boolean;
  updatedBy: string;
}): Promise<OfficerResult> {
  const store = getStore();
  const officer = await store.getOfficerById(input.id);
  if (!officer) return { ok: false, error: "Officer not found." };
  if (backend() === "local") {
    const row = await findLocalOfficerByEmail(officer.email);
    if (!row) return { ok: false, error: "Officer not found." };
    await upsertLocalOfficer({ ...row, role: input.role ?? row.role, active: input.active ?? row.active });
  } else {
    const patch: Record<string, unknown> = {};
    if (input.role) patch.role = input.role;
    if (input.active !== undefined) patch.active = input.active;
    const { error } = await supabaseAdmin().from("officers").update(patch).eq("id", input.id);
    if (error) return { ok: false, error: error.message };
  }
  await store.audit({ officerId: input.updatedBy, action: "officer.update", target: officer.email, details: { role: input.role, active: input.active } });
  return { ok: true };
}
