"use client";

import { useEffect, useState } from "react";

/** 1pm UK on 15 December 2026. That date is GMT, so this is 13:00 UTC. */
const HMRC_DOWNTIME_ENDS_MS = Date.parse("2026-12-15T13:00:00Z");

export function HmrcDowntimeNotice() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const remaining = HMRC_DOWNTIME_ENDS_MS - Date.now();
    if (remaining <= 0) {
      setVisible(false);
      return;
    }
    const id = window.setTimeout(() => setVisible(false), remaining);
    return () => window.clearTimeout(id);
  }, []);

  if (!visible) return null;

  return (
    <p className="mx-auto mb-5 max-w-4xl text-sm leading-relaxed text-amber-100 sm:text-[15px]">
      HMRC Making Tax Digital is unavailable from 5pm on Friday 11 December until 1pm on Tuesday 15 December 2026.
      SelfSubmit stays open for your records, but quarterly updates cannot be sent to HMRC in that window. Check{" "}
      <a
        href="https://api-platform-status.production.tax.service.gov.uk/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-white underline underline-offset-2"
      >
        HMRC API status
      </a>{" "}
      before you try again.
    </p>
  );
}
