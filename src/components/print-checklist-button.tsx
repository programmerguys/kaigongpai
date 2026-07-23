"use client";

import { trackAcquisitionEvent } from "@/lib/acquisition";

export function PrintChecklistButton({ source }: { source: string }) {
  return (
    <button
      className="guide-print-button"
      type="button"
      onClick={() => {
        trackAcquisitionEvent("checklist_print", source);
        window.print();
      }}
    >
      打印 / 保存这份清单
    </button>
  );
}
