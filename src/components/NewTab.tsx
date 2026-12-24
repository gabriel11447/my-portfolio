"use client";

import { useCopy } from "@/i18n";

/** Warns a screen reader that the link it is in opens somewhere else. */
export default function NewTab() {
  return <span className="srOnly"> {useCopy().newTab}</span>;
}
