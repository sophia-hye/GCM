"use client";

import { useActionState } from "react";
import {
  requestSupporterAccess,
  type SupporterActionState,
} from "@/app/actions/supporters";

/** 서포터즈 열람 '요청' 버튼 (미요청/반려 상태에서 노출) */
export function RequestSupporterButton({
  label,
  pendingLabel,
}: {
  label: string;
  pendingLabel: string;
}) {
  const [state, action, pending] = useActionState<SupporterActionState, FormData>(
    requestSupporterAccess,
    {},
  );

  return (
    <form action={action} className="inline-flex flex-col items-center gap-2">
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a877] px-7 py-3.5 text-sm font-semibold text-[#1a1610] transition-colors hover:bg-[#d8bd8c] disabled:opacity-60"
      >
        {pending ? pendingLabel : label}
      </button>
      {state.error ? <span className="text-sm text-red-600">{state.error}</span> : null}
    </form>
  );
}
