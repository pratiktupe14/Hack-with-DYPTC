"use client";

import { useState } from "react";
import { QrCode, Upload } from "lucide-react";
import { decodeQrFromImageFile } from "@/lib/admin-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VOLUNTEER_DEPT_PERMISSIONS } from "@/components/volunteer/volunteer-nav";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { LiveQrCameraScanner } from "@/components/shared/live-qr-camera-scanner";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";

export default function VolunteerScannerPage() {
  const {
    volunteers,
    volunteerPreferences,
    meals,
    checkInParticipant,
    checkOutParticipant,
    redeemMeal,
    toggleParticipantDistribution,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const me =
    volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ??
    volunteers[0];
  const perms = me ? VOLUNTEER_DEPT_PERMISSIONS[me.duty] : null;

  const [mode, setMode] = useState<"checkin" | "checkout" | "meal" | "kit">("checkin");
  const [mealId, setMealId] = useState(meals[0]?.id ?? "meal-bf");
  const [inputCode, setInputCode] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const canRunMode =
    !perms ||
    (mode === "checkin" || mode === "checkout"
      ? perms.canCheckIn
      : mode === "meal"
        ? perms.canRedeemFood
        : perms.canVerifyKits);

  const processCode = (raw: string) => {
    if (!canRunMode) {
      setResult(`Department RBAC blocked: ${me?.duty} cannot run "${mode}" scans.`);
      showToast({ title: "Restricted by department permissions", variant: "error" });
      return;
    }
    const cleanId = raw.includes("|") ? raw.split("|")[1] : raw.trim();
    if (!cleanId) {
      setResult("Enter or scan a valid demo participant ID.");
      return;
    }
    if (mode === "checkin") {
      const res = checkInParticipant(raw);
      setResult(res.message);
      showToast({ title: res.message, variant: res.ok ? "default" : "error" });
    } else if (mode === "checkout") {
      const res = checkOutParticipant(cleanId);
      setResult(res.message);
      showToast({ title: res.message, variant: res.ok ? "default" : "error" });
    } else if (mode === "meal") {
      const res = redeemMeal(cleanId, mealId);
      setResult(res.message);
      showToast({ title: res.message, variant: res.ok ? "default" : "error" });
    } else {
      toggleParticipantDistribution(cleanId, "kit");
      const msg = `Welcome kit status toggled for ${cleanId} (synced).`;
      setResult(msg);
      showToast({ title: msg });
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const decoded = await decodeQrFromImageFile(file);
      if (!decoded) {
        setResult("No decodable QR code found in uploaded image.");
        return;
      }
      setInputCode(decoded);
      processCode(decoded);
    } catch {
      setResult("Failed to decode image.");
    }
  };

  return (
    <VolunteerShell
      pageTitle="QR Scanner"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "QR Scanner" }]}
    >
      <VolIntro
        eyebrow="Field Scanning Unit"
        title="Functional QR Scanner"
        description="Decode real ISO QR images via jsQR or verify manually. Switches cleanly between Check-In, Check-Out, Meal Coupon, and Welcome Kit modes."
      />
      <VolBanner message={`Active department: ${me?.duty ?? "Crew"}. Permissions enforce frontend demo guardrails (non-production).`} />

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "checkin", label: "Check-In" },
            { id: "checkout", label: "Check-Out" },
            { id: "meal", label: "Meal Coupon" },
            { id: "kit", label: "Welcome Kit" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold ${
              mode === m.id
                ? "border-[#DC2626] bg-[#DC2626] text-white"
                : "border-white/15 bg-[#0B1228] text-[#CBD5E1]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {!canRunMode ? (
        <VolBadge label={`RBAC Restricted: ${me?.duty} lacks ${mode} permission`} />
      ) : null}

      <VolCard accent="dual" className="space-y-4 p-5">
        <LiveQrCameraScanner theme="dark" onDecode={processCode} />

        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#3B82F6]/50 bg-[#060A18]/70 p-4 text-center">
          <QrCode className="h-8 w-8 text-[#60A5FA]" />
          <p className="text-xs text-[#CBD5E1]">
            Or upload any PNG/JPG pass below to decode immediately offline with jsQR.
          </p>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]">
            <Upload className="h-4 w-4" />
            Upload QR Pass Image
            <input type="file" accept="image/*" onChange={handleUpload} className="sr-only" />
          </label>
        </div>

        {mode === "meal" ? (
          <select
            aria-label="Meal session"
            value={mealId}
            onChange={(e) => setMealId(e.target.value)}
            className="h-10 w-full rounded-xl border border-white/15 bg-[#060A18] px-3 text-xs text-white"
          >
            {meals.map((m) => (
              <option key={m.id} value={m.id}>{m.meal}</option>
            ))}
          </select>
        ) : null}

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="Manual ID e.g. DEMO-PART-2027-014"
            className="h-11 flex-1 rounded-xl border border-white/15 bg-[#060A18] px-3 font-mono text-xs text-white"
          />
          <button
            type="button"
            disabled={!canRunMode}
            onClick={() => processCode(inputCode)}
            className="cursor-pointer rounded-xl bg-[#DC2626] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#B91C1C] disabled:opacity-45"
          >
            Verify &amp; Process
          </button>
        </div>

        {result ? (
          <div className="rounded-xl border border-[#3B82F6]/45 bg-[#2563EB]/15 p-3.5 font-mono text-xs text-[#BFDBFE]">
            {result}
          </div>
        ) : null}
      </VolCard>
    </VolunteerShell>
  );
}
