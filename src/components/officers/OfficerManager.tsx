"use client";

import { useActionState } from "react";
import { addOfficerAction, updateOfficerAction, type ActionState } from "@/app/officers/actions";
import type { Officer } from "@/lib/domain/types";
import { inputBase, Spinner } from "@/components/submit/fields";
import { Badge } from "./ui";

export function OfficerManager({ officers, meId }: { officers: Officer[]; meId: string }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(addOfficerAction, null);
  const e = state?.errors ?? {};
  return (
    <div>
      <ul className="divide-y divide-rule border-y border-rule">
        {officers.map((o) => (
          <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <span className="min-w-0">
              <span className="font-semibold">{o.displayName}</span>
              {o.id === meId && <span className="text-stone"> (you)</span>}
              <span className="block truncate t-small text-stone">{o.email}</span>
            </span>
            {o.id === meId ? (
              <Badge tone="info">Administrator</Badge>
            ) : (
              <span className="flex flex-wrap items-center gap-2">
                {!o.active && <Badge tone="bad">Inactive</Badge>}
                <form action={updateOfficerAction}>
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="role" value={o.role === "admin" ? "judge" : "admin"} />
                  <button type="submit" className="border border-rule px-2.5 py-1 t-small font-semibold hover:border-ink" title="Switch role">
                    {o.role === "admin" ? "Administrator" : "Judge"} <span className="font-normal text-stone">· switch</span>
                  </button>
                </form>
                <form action={updateOfficerAction}>
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="active" value={o.active ? "0" : "1"} />
                  <button type="submit" className={`px-2.5 py-1 t-small font-semibold underline underline-offset-4 ${o.active ? "text-danger" : "text-forest"}`}>
                    {o.active ? "Deactivate" : "Reactivate"}
                  </button>
                </form>
              </span>
            )}
          </li>
        ))}
      </ul>

      <form action={action} className="mt-8 space-y-4 border-t-2 border-ink pt-5">
        <h3 className="font-semibold">Add an officer</h3>
        <div>
          <label htmlFor="off-email" className="t-small font-semibold">Email</label>
          <input id="off-email" name="email" type="email" required autoComplete="off" className={`${inputBase} mt-1 py-2.5`} aria-invalid={!!e.email || undefined} />
          {e.email && <p className="mt-1 t-small font-medium text-danger">{e.email}</p>}
        </div>
        <div>
          <label htmlFor="off-name" className="t-small font-semibold">Name</label>
          <input id="off-name" name="displayName" required maxLength={80} className={`${inputBase} mt-1 py-2.5`} aria-invalid={!!e.displayName || undefined} />
          {e.displayName && <p className="mt-1 t-small font-medium text-danger">{e.displayName}</p>}
        </div>
        <fieldset>
          <legend className="t-small font-semibold">Role</legend>
          <div className="mt-1 flex gap-4">
            <label className="flex items-center gap-2"><input type="radio" name="role" value="judge" defaultChecked className="accent-[var(--color-forest)]" /> Judge</label>
            <label className="flex items-center gap-2"><input type="radio" name="role" value="admin" className="accent-[var(--color-forest)]" /> Administrator</label>
          </div>
          <p className="mt-1 t-small text-stone">Judges review and score entries. Administrators can also change settings, see rankings, export and manage officers.</p>
        </fieldset>
        <div>
          <label htmlFor="off-pass" className="t-small font-semibold">Temporary password</label>
          <input id="off-pass" name="password" type="text" autoComplete="off" className={`${inputBase} mt-1 py-2.5`} aria-invalid={!!e.password || undefined} />
          <p className="mt-1 t-small text-stone">
            At least 10 characters; share it with them privately. If you already created their login in Supabase, leave this
            blank to keep the password you set there. They sign in at /officers/login.
          </p>
          {e.password && <p className="mt-1 t-small font-medium text-danger">{e.password}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={pending} className="inline-flex h-11 items-center gap-2 bg-ink px-5 font-semibold text-paper hover:bg-forest disabled:opacity-60">
            {pending && <Spinner />}
            Add officer
          </button>
          {state && <p role="status" className={`t-small font-medium ${state.ok ? "text-forest" : "text-danger"}`}>{state.message}</p>}
        </div>
      </form>
    </div>
  );
}
