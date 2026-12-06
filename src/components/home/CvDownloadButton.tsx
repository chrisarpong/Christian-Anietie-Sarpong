"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface CvDownloadButtonProps {
  cvUrl: string | null;
  label: string;
  unavailableNote: string;
}

export function CvDownloadButton({
  cvUrl,
  label,
  unavailableNote,
}: CvDownloadButtonProps) {
  const [showNotice, setShowNotice] = useState(false);

  if (cvUrl) {
    return (
      <Button href={cvUrl} download variant="secondary" size="lg">
        {label}
      </Button>
    );
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        variant="secondary"
        size="lg"
        aria-disabled="true"
        onClick={() => setShowNotice((prev) => !prev)}
        className="opacity-85"
      >
        {label}
      </Button>
      {showNotice ? (
        <p role="status" className="font-mono text-xs text-muted">
          {unavailableNote}
        </p>
      ) : null}
    </div>
  );
}
