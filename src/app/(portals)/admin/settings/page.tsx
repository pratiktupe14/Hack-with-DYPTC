"use client";

import { useRef, useState } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import { triggerBlobDownload } from "@/lib/participant-utils";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminBanner, AdminCard, AdminIntro } from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export default function AdminSettingsPage() {
  const store = useCommandStore();
  const { settings, updateAdminSettings, resetCommandDemo, importBackupJson } = store;
  const showToast = useUIStore((s) => s.showToast);

  const [resetOpen, setResetOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const exportBackup = () => {
    const payload = {
      eventConfig: store.eventConfig,
      cmsSections: store.cmsSections,
      participants: store.participants,
      teams: store.teams,
      registrations: store.registrations,
      missions: store.missions,
      tracks: store.tracks,
      submissions: store.submissions,
      evaluations: store.evaluations,
      payments: store.payments,
      sponsors: store.sponsors,
      financeEntries: store.financeEntries,
    };
    triggerBlobDownload(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), "HWD2027-DEMO-Admin-Backup.json");
    showToast({ title: "Demo JSON backup exported" });
  };

  const handleImport = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    const res = importBackupJson(text);
    showToast({ title: res.ok ? "Backup Restored" : "Import Error", description: res.message, variant: res.ok ? "default" : "error" });
  };

  return (
    <AdminShell pageTitle="Admin Settings" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Settings" }]}>
      <AdminIntro
        eyebrow="Platform Governance"
        title="Admin Settings"
        description="Configure demo admin profile, interface preferences, maintenance preview, and local JSON backup/reset tools."
      />
      <AdminBanner message="No real API keys, secrets, or database credentials are stored here." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AdminCard className="space-y-4 p-6">
          <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Admin Profile (Demo)</h3>
          <label className="block space-y-1 text-xs">
            <span className="text-[#475569]">Display Name</span>
            <Input value={settings.adminName} onChange={(e) => updateAdminSettings({ adminName: e.target.value })} />
          </label>
          <label className="block space-y-1 text-xs">
            <span className="text-[#475569]">Demo Email</span>
            <Input value={settings.adminEmail} onChange={(e) => updateAdminSettings({ adminEmail: e.target.value })} />
          </label>
        </AdminCard>

        <AdminCard className="space-y-3 p-6">
          <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Interface &amp; Maintenance Preview</h3>
          {[
            { key: "maintenancePreview" as const, label: "Maintenance Mode Preview (Admin Banner Only)" },
            { key: "compactTables" as const, label: "Compact Data Tables" },
            { key: "reducedMotion" as const, label: "Reduced Motion Preference" },
            { key: "emailDigestEnabled" as const, label: "Email Digest Placeholder (No real mail)" },
          ].map((item) => (
            <label key={item.key} className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs text-[#475569]">
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={settings[item.key]}
                onChange={(e) => updateAdminSettings({ [item.key]: e.target.checked })}
              />
            </label>
          ))}
        </AdminCard>

        <AdminCard accent="cyan" className="space-y-3 p-6">
          <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Backup &amp; Restore Demo Store</h3>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={exportBackup}><Download className="h-3.5 w-3.5" />Export JSON Backup</Button>
            <Button size="sm" variant="outline" onClick={() => fileRef.current?.click()}><Upload className="h-3.5 w-3.5" />Import JSON Backup</Button>
            <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={(e) => { void handleImport(e.target.files?.[0]); e.target.value = ""; }} />
          </div>
        </AdminCard>

        <AdminCard accent="gold" className="space-y-3 p-6">
          <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">Reset Admin Demo State</h3>
          <p className="text-xs text-[#64748B]">Clears hwd-2027-command-hub-v1 and restores default fictional seed data.</p>
          <Button size="sm" variant="outline" className="border-[#FED7AA] text-[#C2410C]" onClick={() => setResetOpen(true)}>
            <RotateCcw className="h-3.5 w-3.5" />Reset All Admin Demo Data
          </Button>
        </AdminCard>
      </div>

      <ConfirmationDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset Admin Command Demo Data?"
        description="Removes all local admin modifications, logs, and CRM entries."
        confirmLabel="Confirm Reset"
        destructive
        onConfirm={() => {
          resetCommandDemo();
          setResetOpen(false);
          showToast({ title: "Admin demo data reset" });
        }}
      />
    </AdminShell>
  );
}
