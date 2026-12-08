"use client";

import { useState } from "react";
import { deleteSubmissionAction } from "@/app/officers/actions";
import { inputBase } from "@/components/submit/fields";

/** Admin-only: permanently delete an entry (for withdrawal or data-deletion requests). */
export function DeleteEntry({ id, reference }: { id: string; reference: string }) {
  const [text, setText] = useState("");
  return (
    <form action={deleteSubmissionAction} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <p className="t-small text-stone">
        Use this when a student withdraws or asks for their data to be deleted. It permanently removes {reference}, its
        team details, scores and uploaded files. This can’t be undone.
      </p>
      <label htmlFor="del-confirm" className="block t-small font-semibold">
        Type DELETE to confirm
      </label>
      <div className="flex flex-wrap gap-3">
        <input id="del-confirm" name="confirm" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" className={`${inputBase} w-40 py-2`} />
        <button type="submit" disabled={text.trim().toUpperCase() !== "DELETE"} className="h-[42px] bg-danger px-4 font-semibold text-paper disabled:cursor-not-allowed disabled:opacity-40">
          Delete entry
        </button>
      </div>
    </form>
  );
}
