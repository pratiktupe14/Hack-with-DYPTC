"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import { Camera, CameraOff, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export function LiveQrCameraScanner({
  onDecode,
  theme = "dark",
  className,
}: {
  onDecode: (value: string) => void;
  theme?: "dark" | "light";
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastDecodedRef = useRef<{ value: string; at: number }>({ value: "", at: 0 });

  const [active, setActive] = useState(false);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceId, setDeviceId] = useState<string>("");
  const [status, setStatus] = useState<string>("Camera idle. Click Start Live Camera to begin scanning.");
  const [error, setError] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setActive(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const onDecodeRef = useRef(onDecode);
  useEffect(() => {
    onDecodeRef.current = onDecode;
  }, [onDecode]);

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    const tick = () => {
      if (cancelled) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState >= 2) {
        const w = video.videoWidth;
        const h = video.videoHeight;
        if (w > 0 && h > 0) {
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          if (ctx) {
            ctx.drawImage(video, 0, 0, w, h);
            const frame = ctx.getImageData(0, 0, w, h);
            const result = jsQR(frame.data, frame.width, frame.height, {
              inversionAttempts: "dontInvert",
            });
            if (result?.data) {
              const now = Date.now();
              if (
                result.data !== lastDecodedRef.current.value ||
                now - lastDecodedRef.current.at > 2500
              ) {
                lastDecodedRef.current = { value: result.data, at: now };
                setStatus(`QR detected: ${result.data}`);
                onDecodeRef.current(result.data);
              }
            }
          }
        }
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };
    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [active]);

  const startCamera = useCallback(
    async (preferredDeviceId?: string) => {
      setError(null);
      if (
        typeof navigator === "undefined" ||
        !navigator.mediaDevices ||
        typeof navigator.mediaDevices.getUserMedia !== "function"
      ) {
        setError("Live camera API is unavailable in this browser or context (HTTPS/localhost required). Use QR image upload or manual ID below.");
        return;
      }

      stopCamera();
      setStatus("Requesting camera permission...");

      try {
        const videoConstraint: MediaTrackConstraints = preferredDeviceId
          ? { deviceId: { exact: preferredDeviceId } }
          : { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } };

        const stream = await navigator.mediaDevices.getUserMedia({
          video: videoConstraint,
          audio: false,
        });
        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        if (typeof navigator.mediaDevices.enumerateDevices === "function") {
          const list = await navigator.mediaDevices.enumerateDevices();
          setDevices(list.filter((d) => d.kind === "videoinput"));
        }

        setActive(true);
        setStatus("Live camera active — align any ISO QR pass inside the frame.");
      } catch (err) {
        const name = err instanceof Error ? err.name : "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          setError("Camera permission denied. Allow camera access or use QR image upload / manual ID.");
        } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
          setError("No camera device detected on this machine. Use QR image upload or manual ID.");
        } else if (name === "NotReadableError") {
          setError("Camera is currently busy in another application.");
        } else {
          setError("Unable to start live camera feed. Use QR image upload or manual ID.");
        }
        setStatus("Camera stopped.");
        stopCamera();
      }
    },
    [stopCamera]
  );

  const isLight = theme === "light";

  return (
    <div
      className={cn(
        "space-y-3 rounded-2xl border p-4",
        isLight
          ? "border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]"
          : "border-[#3B82F6]/40 bg-[#060A18]/80 text-[#F4F4F5]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-xs font-semibold">
          <Camera className={cn("h-4 w-4", isLight ? "text-[#1D4ED8]" : "text-[#60A5FA]")} />
          Live Camera QR Scanner (jsQR)
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {devices.length > 1 ? (
            <select
              aria-label="Select camera"
              value={deviceId}
              onChange={(e) => {
                setDeviceId(e.target.value);
                if (active) void startCamera(e.target.value);
              }}
              className={cn(
                "h-8 rounded-lg border px-2 text-[11px]",
                isLight ? "border-[#CBD5E1] bg-white text-[#0F172A]" : "border-white/15 bg-[#0B1228] text-white"
              )}
            >
              {devices.map((d, idx) => (
                <option key={d.deviceId || idx} value={d.deviceId}>
                  {d.label || `Camera ${idx + 1}`}
                </option>
              ))}
            </select>
          ) : null}
          {!active ? (
            <button
              type="button"
              onClick={() => void startCamera(deviceId || undefined)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white",
                isLight ? "bg-[#1D4ED8] hover:bg-[#1E3A8A]" : "bg-[#2563EB] hover:bg-[#1D4ED8]"
              )}
            >
              <Camera className="h-3.5 w-3.5" />
              Start Live Camera
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => void startCamera(deviceId || undefined)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold",
                  isLight ? "border-[#CBD5E1] bg-white text-[#475569]" : "border-white/15 bg-white/5 text-[#CBD5E1]"
                )}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry
              </button>
              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setStatus("Camera stopped.");
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C]"
              >
                <CameraOff className="h-3.5 w-3.5" />
                Stop Camera
              </button>
            </>
          )}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-dashed border-[#64748B]/40 bg-black/90">
        <video
          ref={videoRef}
          muted
          playsInline
          className={cn("h-56 w-full object-cover sm:h-64", active ? "block" : "hidden")}
        />
        {!active ? (
          <div className="flex h-40 flex-col items-center justify-center gap-2 px-4 text-center text-xs text-slate-300">
            <Camera className="h-7 w-7 opacity-70" />
            <span>{status}</span>
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-xl border-2 border-[#F97316]/80 shadow-[0_0_0_9999px_rgba(0,0,0,0.32)]"
          />
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {error ? (
        <p role="alert" className={cn("rounded-lg border px-3 py-2 text-xs", isLight ? "border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]" : "border-[#EF4444]/45 bg-[#DC2626]/15 text-[#FCA5A5]")}>
          {error}
        </p>
      ) : (
        <p className={cn("font-mono text-[11px]", isLight ? "text-[#475569]" : "text-[#94A3B8]")}>
          {status}
        </p>
      )}
    </div>
  );
}
