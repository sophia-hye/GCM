"use client";

import { useActionState } from "react";
import { requestWorkbook, type WorkbookActionState } from "@/app/actions/workbook";

/** 워크북 다운로드 '요청' 버튼 (신규/반려 상태에서 노출) */
export function RequestWorkbookButton({
  slug,
  label,
  pendingLabel,
}: {
  slug: string;
  label: string;
  pendingLabel: string;
}) {
  const [state, action, pending] = useActionState<WorkbookActionState, FormData>(
    requestWorkbook,
    {},
  );

  return (
    <form action={action} className="inline-flex flex-col gap-2">
      <input type="hidden" name="slug" value={slug} />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-court px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? pendingLabel : label}
      </button>
      {state.error ? <span className="text-sm text-red-600">{state.error}</span> : null}
    </form>
  );
}
