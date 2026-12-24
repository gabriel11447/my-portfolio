"use client";

import { useCopy } from "@/i18n";

/** The first two stops for a keyboard or a screen reader, out of sight until then. */
export default function SkipLinks() {
  const copy = useCopy();
  return (
    <>
      <a className="skip" href="#ride">
        {copy.skip}
      </a>
      <a className="skip" href="#access">
        {copy.skipToAccess}
      </a>
    </>
  );
}
