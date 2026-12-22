"use client";

import { useEffect, useState } from "react";
import { generateQrDataUrl } from "@/lib/admin-utils";
import { cn } from "@/lib/utils";

/**
 * Renders a genuine ISO/IEC 18004 standards-compliant decodable QR code
 * generated completely offline via `qrcode`. Always label demo tokens clearly.
 */
export function IsoQrCode({
  value,
  size = 180,
  className,
}: {
  value: string;
  size?: number;
  className?: string;
}) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    generateQrDataUrl(value, size * 2)
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl(null);
      });
    return () => {
      active = false;
    };
  }, [value, size]);

  if (!dataUrl) {
    return (
      <div
        className={cn("animate-pulse rounded bg-white/10", className)}
        style={{ width: size, height: size }}
        aria-label="Generating QR code"
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={dataUrl}
      width={size}
      height={size}
      alt={`Standards-compliant QR code for ${value}`}
      className={cn("rounded bg-white", className)}
    />
  );
}
