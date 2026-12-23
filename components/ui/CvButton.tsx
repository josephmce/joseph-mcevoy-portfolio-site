"use client";

import { useCvViewer } from "@/components/cv/CvViewerProvider";

export function CvButton({ className = "button button-small" }: { className?: string }) {
  const openCv = useCvViewer();

  return <button type="button" className={className} onClick={openCv} aria-haspopup="dialog">View CV</button>;
}
