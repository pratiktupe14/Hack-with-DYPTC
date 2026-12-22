"use client";

import { useState } from "react";
import { Camera, Save } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { VolunteerShell } from "@/components/volunteer/volunteer-shell";
import { VolBadge, VolBanner, VolCard, VolIntro } from "@/components/volunteer/volunteer-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function VolunteerProfilePage() {
  const { volunteers, volunteerPreferences, updateVolunteerPreferences, upsertVolunteerSafe } =
    useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const me =
    volunteers.find((v) => v.id === volunteerPreferences.activeVolunteerId) ??
    volunteers[0];

  const [name, setName] = useState(me?.name ?? "");
  const [phone, setPhone] = useState(volunteerPreferences.phone);
  const [emergency, setEmergency] = useState(volunteerPreferences.emergencyContact);
  const [skills, setSkills] = useState(volunteerPreferences.skills.join(", "));

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
      showToast({ title: "Select an image under 2 MB", variant: "error" });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateVolunteerPreferences({ avatarDataUrl: String(reader.result) });
      showToast({ title: "Photo preview saved locally" });
    };
    reader.readAsDataURL(file);
  };

  return (
    <VolunteerShell
      pageTitle="My Profile"
      breadcrumbs={[{ label: "Volunteer", href: "/volunteer" }, { label: "Profile" }]}
    >
      <VolIntro
        eyebrow="Crew Identity"
        title="Volunteer Profile"
        description="Placeholder crew slot profile synced locally with Admin & Organizer rosters."
      />
      <VolBanner />

      <VolCard accent="dual" className="flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center">
        <div className="relative h-20 w-20 shrink-0">
          {volunteerPreferences.avatarDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={volunteerPreferences.avatarDataUrl}
              alt={name}
              className="h-20 w-20 rounded-full border-2 border-[#60A5FA] object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#DC2626]/60 bg-[#0B1228] font-mono text-xl font-bold text-[#FCA5A5]">
              V1
            </div>
          )}
          <label
            htmlFor="vol-photo"
            className="absolute right-0 bottom-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#DC2626] text-white"
          >
            <Camera className="h-3.5 w-3.5" />
            <input id="vol-photo" type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
          </label>
        </div>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-lg font-semibold text-white">{me?.name}</h3>
            <VolBadge label={me?.duty ?? "Crew"} />
          </div>
          <p className="font-mono text-xs text-[#60A5FA]">{me?.id} · {me?.department}</p>
          <p className="text-xs text-[#94A3B8]">Reports to: {me?.coordinator} · {me?.location}</p>
        </div>
      </VolCard>

      <VolCard className="space-y-4 p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-1 text-xs">
            <span className="text-[#CBD5E1]">Display Name (Demo Slot)</span>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-[#CBD5E1]">Phone (Demo Placeholder)</span>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-[#CBD5E1]">Emergency Contact</span>
            <Input value={emergency} onChange={(e) => setEmergency(e.target.value)} />
          </label>
          <label className="space-y-1 text-xs">
            <span className="text-[#CBD5E1]">Skills (comma-separated)</span>
            <Input value={skills} onChange={(e) => setSkills(e.target.value)} />
          </label>
        </div>
        <Button
          className="bg-[#DC2626] text-white hover:bg-[#B91C1C]"
          onClick={() => {
            if (me) {
              const res = upsertVolunteerSafe({ ...me, name: name.trim() || me.name });
              if (!res.ok) {
                showToast({ title: res.message, variant: "error" });
                return;
              }
            }
            updateVolunteerPreferences({
              phone,
              emergencyContact: emergency,
              skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
            });
            showToast({ title: "Volunteer profile saved & synced" });
          }}
        >
          <Save className="h-4 w-4" />Save Profile
        </Button>
      </VolCard>
    </VolunteerShell>
  );
}
