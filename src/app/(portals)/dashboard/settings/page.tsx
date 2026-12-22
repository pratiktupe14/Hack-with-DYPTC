"use client";

import { useState } from "react";
import { LogOut, RotateCcw, Shield } from "lucide-react";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  PageIntro,
} from "@/components/participant/participant-primitives";
import { Button } from "@/components/ui/button";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export default function ParticipantSettingsPage() {
  const { settings, updateSettings, resetDemoData, setLoggedOutPreview } =
    useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [resetOpen, setResetOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  return (
    <ParticipantShell
      pageTitle="Settings"
      breadcrumbs={[
        { label: "Participant Dashboard", href: "/dashboard" },
        { label: "Settings" },
      ]}
    >
      <PageIntro
        eyebrow="Workspace Controls"
        title="Settings & Preferences"
        description="Configure local demo preferences, notification toggles, privacy visibility, and session resets."
      />

      <DemoNoticeBanner compact message="Zero passwords or real authentication tokens are collected or stored here." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CmdCard accent="cyan" className="space-y-4 p-6">
          <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">
            Notification Preferences
          </h3>
          <ToggleRow
            label="Email Updates (Future Backend)"
            description="Receive announcements via registered email once live delivery is enabled."
            checked={settings.emailUpdates}
            onChange={(v) => updateSettings({ emailUpdates: v })}
          />
          <ToggleRow
            label="Submission Deadline Reminders"
            description="Highlight approaching Round 1 and Round 2 submission cutoffs."
            checked={settings.submissionReminders}
            onChange={(v) => updateSettings({ submissionReminders: v })}
          />
          <ToggleRow
            label="Payment & Receipt Alerts"
            description="Show notices for Round 2 confirmation status changes."
            checked={settings.paymentAlerts}
            onChange={(v) => updateSettings({ paymentAlerts: v })}
          />
          <ToggleRow
            label="Announcement Popups"
            description="Surface unread command-feed banners inside the dashboard."
            checked={settings.announcementPopups}
            onChange={(v) => updateSettings({ announcementPopups: v })}
          />
        </CmdCard>

        <CmdCard accent="neutral" className="space-y-4 p-6">
          <h3 className="font-heading text-base font-semibold text-[#F4F4F5]">
            Display &amp; Privacy
          </h3>
          <ToggleRow
            label="Reduced Motion Preference"
            description="Hint to keep UI motion restrained (OS prefers-reduced-motion is always honored)."
            checked={settings.reducedMotionPreferred}
            onChange={(v) => updateSettings({ reducedMotionPreferred: v })}
          />
          <div className="space-y-1.5 border-t border-white/10 pt-3">
            <label htmlFor="profile-vis" className="font-heading text-xs font-medium text-[#D8DCE8]">
              Profile Visibility
            </label>
            <select
              id="profile-vis"
              value={settings.profileVisibility}
              onChange={(e) =>
                updateSettings({
                  profileVisibility: e.target.value as typeof settings.profileVisibility,
                })
              }
              className="h-10 w-full rounded-md border border-input bg-[#080A20] px-3 text-sm text-[#F4F4F5]"
            >
              <option value="team">Team Members Only</option>
              <option value="mentors-judges">Team, Assigned Mentors &amp; Judges</option>
              <option value="private">Private (Self Only)</option>
            </select>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#080A20] p-3 text-xs text-[#A5AECB]">
            Timezone locked to <strong className="font-mono text-[#F4F4F5]">{settings.timezone}</strong>.
          </div>
        </CmdCard>

        <CmdCard accent="neutral" className="space-y-3 p-6">
          <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-[#F4F4F5]">
            <Shield className="h-4 w-4 text-[#00D4FF]" />
            Security &amp; Session Info (Placeholder)
          </h3>
          <p className="text-xs leading-relaxed text-[#A5AECB]">
            Active session: <span className="font-mono text-[#F4F4F5]">{settings.activeSessionLabel}</span>
          </p>
          <p className="text-xs leading-relaxed text-[#A5AECB]">
            Supabase authentication, password resets, and MFA will be connected in the backend integration phase.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setLogoutOpen(true)}
            className="border-[#B91C1C]/45 text-red-300 hover:bg-[#B91C1C]/20"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Logout (Demo)
          </Button>
        </CmdCard>

        <CmdCard accent="gold" className="space-y-3 p-6">
          <h3 className="flex items-center gap-2 font-heading text-base font-semibold text-[#F4F4F5]">
            <RotateCcw className="h-4 w-4 text-[#FFC96C]" />
            Local Demo Data Control
          </h3>
          <p className="text-xs leading-relaxed text-[#A5AECB]">
            Clear all browser-saved edits (profile, team roster, drafts, tickets, simulated payments) and restore the clean default demo workspace.
          </p>
          <Button type="button" variant="outline" size="sm" onClick={() => setResetOpen(true)} className="border-[#FFC96C]/45 text-[#FFC96C]">
            Reset All Demo Data
          </Button>
        </CmdCard>
      </div>

      <ConfirmationDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset Local Demo Data?"
        description="Removes all changes stored in localStorage under hwd-2027-participant-demo-v1."
        confirmLabel="Reset Demo Data"
        destructive
        onConfirm={() => {
          resetDemoData();
          setResetOpen(false);
          showToast({ title: "Demo workspace reset" });
        }}
      />

      <ConfirmationDialog
        open={logoutOpen}
        onOpenChange={setLogoutOpen}
        title="Logout of Demo Session?"
        description="Ends the local frontend preview only — no server session exists."
        confirmLabel="Logout (Demo)"
        destructive
        onConfirm={() => {
          setLogoutOpen(false);
          setLoggedOutPreview(true);
        }}
      />
    </ParticipantShell>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-3 first:border-t-0 first:pt-0">
      <div>
        <p className="font-heading text-xs font-semibold text-[#F4F4F5]">{label}</p>
        <p className="text-[11px] text-[#A5AECB]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 h-6 w-11 shrink-0 cursor-pointer rounded-full border transition-colors ${
          checked
            ? "border-[#00D4FF]/60 bg-[#00D4FF]/30"
            : "border-white/20 bg-[#080A20]"
        }`}
      >
        <span
          className={`block h-4 w-4 rounded-full bg-white transition-transform ${
            checked ? "translate-x-5.5" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}
