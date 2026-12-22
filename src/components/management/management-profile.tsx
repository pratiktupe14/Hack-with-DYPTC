"use client";

import { useState } from "react";
import { Camera, Check, Edit3, Save, Trash2, X } from "lucide-react";
import type { ActivityLogEntry, PortalProfileData } from "@/types/admin";
import {
  ManagementCard,
  ManagementField,
  ManagementModal,
  ManagementNotification,
  ManagementStatusBadge,
} from "./management-primitives";

const TABS = [
  "Overview",
  "Personal Information",
  "Responsibilities",
  "Activity History",
  "Account Settings",
] as const;

export function ManagementProfile({
  profile,
  roleBadge,
  logs,
  onSave,
  accountSettingsSlot,
}: {
  profile: PortalProfileData;
  roleBadge: string;
  logs: ActivityLogEntry[];
  onSave: (patch: Partial<PortalProfileData>) => void;
  accountSettingsSlot?: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Overview");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<PortalProfileData>(profile);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [unsavedModal, setUnsavedModal] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const isDirty =
    JSON.stringify(draft) !== JSON.stringify(profile);

  const initials = profile.fullName
    .split(" ")
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        photo: "Select an image file under 2 MB.",
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      setDraft((prev) => ({ ...prev, avatarDataUrl: dataUrl }));
      onSave({ avatarDataUrl: dataUrl });
      setSavedNotice("Profile photograph updated locally (demo preview).");
      setErrors((prev) => ({ ...prev, photo: "" }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: Record<string, string> = {};
    if (draft.fullName.trim().length < 2) nextErr.fullName = "Full name is required.";
    if (!draft.email.includes("@")) nextErr.email = "Enter a valid email address.";
    if (draft.phone.replace(/\D/g, "").length < 8) nextErr.phone = "Enter a valid contact number.";
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    onSave(draft);
    setEditing(false);
    setSavedNotice("Profile saved locally and synced across views.");
  };

  const requestCancel = () => {
    if (isDirty) setUnsavedModal(true);
    else {
      setDraft(profile);
      setEditing(false);
    }
  };

  return (
    <div className="space-y-6">
      {savedNotice ? (
        <ManagementNotification tone="success" title="Saved" message={savedNotice} />
      ) : null}

      {/* Royal Blue & Orange Profile Cover */}
      <ManagementCard className="overflow-hidden">
        <div className="relative h-36 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] sm:h-44">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1/3 opacity-25"
            style={{
              background:
                "linear-gradient(125deg, transparent 20%, #F97316 100%)",
            }}
          />
          <div className="absolute right-6 bottom-4 hidden items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm sm:flex">
            USER ID: {profile.userId}
          </div>
        </div>

        <div className="relative flex flex-col gap-4 px-5 pb-6 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="relative -mt-14 h-24 w-24 shrink-0 sm:-mt-16 sm:h-28 sm:w-28">
              {(editing ? draft.avatarDataUrl : profile.avatarDataUrl) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={(editing ? draft.avatarDataUrl : profile.avatarDataUrl) ?? ""}
                  alt={profile.fullName}
                  className="h-full w-full rounded-full object-cover ring-4 ring-white shadow-md"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] font-mono text-2xl font-bold text-[#1D4ED8] ring-4 ring-white shadow-md">
                  {initials}
                </div>
              )}
              <label
                htmlFor="profile-photo-upload"
                title="Upload or change photo"
                className="absolute right-0 bottom-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F97316] text-white shadow ring-2 ring-white hover:bg-[#C2410C]"
              >
                <Camera className="h-3.5 w-3.5" />
                <input
                  id="profile-photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
              </label>
            </div>

            <div className="space-y-1 pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="mgmt-heading text-xl">{profile.fullName}</h2>
                <ManagementStatusBadge label={roleBadge} />
                <ManagementStatusBadge label={profile.availability} />
              </div>
              <p className="text-xs font-medium text-[#475569]">
                {profile.designation} · {profile.committee}
              </p>
              <p className="font-mono text-[11px] text-[#64748B]">
                {profile.college} · {profile.department}
              </p>
              {errors.photo ? (
                <p className="text-[11px] font-medium text-[#DC2626]">{errors.photo}</p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {profile.avatarDataUrl ? (
              <button
                type="button"
                onClick={() => {
                  onSave({ avatarDataUrl: null });
                  setDraft((p) => ({ ...p, avatarDataUrl: null }));
                  setSavedNotice("Profile photograph removed.");
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#DC2626] hover:bg-[#FEF2F2]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove Photo
              </button>
            ) : null}
            {!editing ? (
              <button
                type="button"
                onClick={() => {
                  setDraft(profile);
                  setActiveTab("Personal Information");
                  setEditing(true);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Edit Profile
              </button>
            ) : (
              <button
                type="button"
                onClick={requestCancel}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F1F5F9]"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* Profile tabs */}
        <div className="flex gap-1 overflow-x-auto border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 pt-2 sm:px-6">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`cursor-pointer whitespace-nowrap border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
                activeTab === tab
                  ? "border-[#F97316] text-[#1D4ED8]"
                  : "border-transparent text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </ManagementCard>

      {/* Tab content */}
      {activeTab === "Overview" ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <ManagementCard className="space-y-3 p-6 lg:col-span-2">
            <h3 className="mgmt-heading text-sm">About &amp; Operational Scope</h3>
            <p className="text-sm leading-relaxed text-[#475569]">{profile.bio}</p>
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <InfoRow label="Reporting Authority" value={profile.reportingAuthority} />
              <InfoRow label="User ID" value={profile.userId} mono />
              <InfoRow label="Official Demo Email" value={profile.email} />
              <InfoRow label="Availability" value={profile.availability} />
            </div>
          </ManagementCard>

          <ManagementCard className="space-y-3 p-6">
            <h3 className="mgmt-heading text-sm">Key Responsibilities</h3>
            <ul className="space-y-2 text-xs text-[#475569]">
              {profile.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F97316]" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </ManagementCard>
        </div>
      ) : activeTab === "Personal Information" ? (
        <ManagementCard className="p-6">
          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ManagementField label="Full Name" error={errors.fullName}>
                <input
                  disabled={!editing}
                  value={draft.fullName}
                  onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                  className="h-10 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs disabled:bg-[#F8FAFC]"
                />
              </ManagementField>
              <ManagementField label="Email Address" error={errors.email}>
                <input
                  disabled={!editing}
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  className="h-10 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs disabled:bg-[#F8FAFC]"
                />
              </ManagementField>
              <ManagementField label="Mobile Number" error={errors.phone}>
                <input
                  disabled={!editing}
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  className="h-10 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs disabled:bg-[#F8FAFC]"
                />
              </ManagementField>
              <ManagementField label="College / Campus">
                <input
                  disabled={!editing}
                  value={draft.college}
                  onChange={(e) => setDraft({ ...draft, college: e.target.value })}
                  className="h-10 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs disabled:bg-[#F8FAFC]"
                />
              </ManagementField>
              <ManagementField label="Department">
                <input
                  disabled={!editing}
                  value={draft.department}
                  onChange={(e) => setDraft({ ...draft, department: e.target.value })}
                  className="h-10 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs disabled:bg-[#F8FAFC]"
                />
              </ManagementField>
              <ManagementField label="Designation">
                <input
                  disabled={!editing}
                  value={draft.designation}
                  onChange={(e) => setDraft({ ...draft, designation: e.target.value })}
                  className="h-10 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs disabled:bg-[#F8FAFC]"
                />
              </ManagementField>
              <ManagementField label="Committee">
                <input
                  disabled={!editing}
                  value={draft.committee}
                  onChange={(e) => setDraft({ ...draft, committee: e.target.value })}
                  className="h-10 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs disabled:bg-[#F8FAFC]"
                />
              </ManagementField>
              <ManagementField label="Availability">
                <select
                  disabled={!editing}
                  value={draft.availability}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      availability: e.target.value as PortalProfileData["availability"],
                    })
                  }
                  className="h-10 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs disabled:bg-[#F8FAFC]"
                >
                  <option value="Available">Available</option>
                  <option value="Busy">Busy</option>
                  <option value="On Break">On Break</option>
                  <option value="Unavailable">Unavailable</option>
                </select>
              </ManagementField>
              <ManagementField label="Reporting Authority">
                <input
                  disabled={!editing}
                  value={draft.reportingAuthority}
                  onChange={(e) =>
                    setDraft({ ...draft, reportingAuthority: e.target.value })
                  }
                  className="h-10 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs disabled:bg-[#F8FAFC]"
                />
              </ManagementField>
              <ManagementField label="User ID (Read-only)">
                <input
                  disabled
                  value={profile.userId}
                  className="h-10 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F1F5F9] px-3 font-mono text-xs text-[#64748B]"
                />
              </ManagementField>
            </div>
            <ManagementField label="Bio">
              <textarea
                rows={3}
                disabled={!editing}
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                className="w-full rounded-[10px] border border-[#CBD5E1] p-3 text-xs disabled:bg-[#F8FAFC]"
              />
            </ManagementField>
            {editing ? (
              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={requestCancel}
                  className="cursor-pointer rounded-[10px] border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#475569]"
                >
                  Cancel
                </button>
              </div>
            ) : null}
          </form>
        </ManagementCard>
      ) : activeTab === "Responsibilities" ? (
        <ManagementCard className="space-y-4 p-6">
          <h3 className="mgmt-heading text-sm">Assigned Operational Mandate</h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {profile.responsibilities.map((r, i) => (
              <div
                key={r}
                className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF7ED] font-mono text-xs font-bold text-[#F97316]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-xs leading-relaxed text-[#0F172A]">{r}</p>
              </div>
            ))}
          </div>
        </ManagementCard>
      ) : activeTab === "Activity History" ? (
        <ManagementCard className="p-6">
          <h3 className="mgmt-heading mb-4 text-sm">Recent Recorded Activity</h3>
          {logs.length === 0 ? (
            <p className="text-xs text-[#64748B]">No recent actions recorded for this profile.</p>
          ) : (
            <div className="divide-y divide-[#F1F5F9]">
              {logs.slice(0, 12).map((l) => (
                <div key={l.id} className="flex flex-col gap-1 py-3 text-xs sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-semibold text-[#1D4ED8]">{l.module}</span>
                    <span className="mx-1.5 text-[#CBD5E1]">·</span>
                    <span className="font-medium text-[#0F172A]">{l.action}</span>
                    <span className="ml-2 font-mono text-[10px] text-[#64748B]">{l.recordId}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#64748B]">{l.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </ManagementCard>
      ) : (
        <ManagementCard className="p-6">
          {accountSettingsSlot ?? (
            <ManagementNotification
              tone="info"
              title="Local Demo Settings"
              message="Authentication, password changes, and 2FA will be configured once backend auth is approved."
            />
          )}
        </ManagementCard>
      )}

      <ManagementModal
        open={unsavedModal}
        onClose={() => setUnsavedModal(false)}
        title="Discard Unsaved Changes?"
        description="Your recent edits have not been saved yet."
      >
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setUnsavedModal(false)}
            className="cursor-pointer rounded-[10px] border border-[#E2E8F0] px-3.5 py-2 text-xs font-semibold text-[#475569]"
          >
            Keep Editing
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(profile);
              setEditing(false);
              setUnsavedModal(false);
            }}
            className="cursor-pointer rounded-[10px] bg-[#DC2626] px-3.5 py-2 text-xs font-semibold text-white"
          >
            Discard Changes
          </button>
        </div>
      </ManagementModal>
    </div>
  );
}

function InfoRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3">
      <p className="text-[10px] font-semibold tracking-wider text-[#64748B] uppercase">
        {label}
      </p>
      <p className={`mt-0.5 text-xs font-medium text-[#0F172A] ${mono ? "font-mono" : ""}`}>
        {value}
      </p>
    </div>
  );
}
