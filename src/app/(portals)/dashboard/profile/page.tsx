"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Camera, Plus, RotateCcw, Save, X } from "lucide-react";
import { calculateProfileCompletion } from "@/lib/participant-utils";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  DemoNoticeBanner,
  PageIntro,
} from "@/components/participant/participant-primitives";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const profileSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email address"),
  mobile: z.string().regex(/^[0-9+\-\s]{10,15}$/, "Enter a valid mobile number"),
  college: z.string().min(2, "College name is required"),
  university: z.string().min(2, "University is required"),
  degree: z.string().min(2, "Degree is required"),
  department: z.string().min(2, "Department is required"),
  academicYear: z.string().min(1, "Select academic year"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  githubUrl: z
    .string()
    .refine((v) => !v || /^https?:\/\//i.test(v), "Must start with http:// or https://"),
  linkedinUrl: z
    .string()
    .refine((v) => !v || /^https?:\/\//i.test(v), "Must start with http:// or https://"),
  dietaryPreference: z.string().optional(),
  emergencyContact: z.string().min(5, "Provide an emergency contact"),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ParticipantProfilePage() {
  const activeScenario = useParticipantStore((s) => s.activeScenario);
  const profile = useParticipantStore((s) => s.profile);
  const formKey = `${activeScenario}:${profile.participantId}:${profile.fullName}`;

  return (
    <ParticipantShell
      pageTitle="My Profile"
      breadcrumbs={[{ label: "Participant Dashboard", href: "/dashboard" }, { label: "My Profile" }]}
    >
      <ProfileFormBody key={formKey} />
    </ParticipantShell>
  );
}

function ProfileFormBody() {
  const profile = useParticipantStore((s) => s.profile);
  const updateProfile = useParticipantStore((s) => s.updateProfile);
  const showToast = useUIStore((s) => s.showToast);

  const [skills, setSkills] = useState<string[]>(profile.skills);
  const [skillInput, setSkillInput] = useState("");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(profile.avatarDataUrl);
  const [skillsDirty, setSkillsDirty] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: profile.fullName,
      email: profile.email,
      mobile: profile.mobile,
      college: profile.college,
      university: profile.university,
      degree: profile.degree,
      department: profile.department,
      academicYear: profile.academicYear,
      city: profile.city,
      state: profile.state,
      githubUrl: profile.githubUrl,
      linkedinUrl: profile.linkedinUrl,
      dietaryPreference: profile.dietaryPreference,
      emergencyContact: profile.emergencyContact,
    },
  });

  const hasUnsaved = form.formState.isDirty || skillsDirty;

  useEffect(() => {
    if (!hasUnsaved) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [hasUnsaved]);

  const completion = calculateProfileCompletion({
    ...profile,
    skills,
    avatarDataUrl: avatarPreview,
  });

  const handleAvatarChange = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
      showToast({
        title: "Invalid avatar image",
        description: "Choose a PNG, JPG, or WebP image under 2 MB.",
        variant: "error",
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarPreview(reader.result);
        setSkillsDirty(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const addSkill = () => {
    const clean = skillInput.trim();
    if (!clean || skills.some((s) => s.toLowerCase() === clean.toLowerCase())) return;
    setSkills((prev) => [...prev, clean]);
    setSkillInput("");
    setSkillsDirty(true);
  };

  const onSubmit = (values: ProfileFormValues) => {
    updateProfile({
      ...values,
      dietaryPreference: values.dietaryPreference ?? "",
      skills,
      avatarDataUrl: avatarPreview,
    });
    form.reset(values);
    setSkillsDirty(false);
    showToast({
      title: "Profile saved locally (Demo)",
      description: "Saved in browser localStorage only — no server database updated.",
    });
  };

  const handleReset = () => {
    form.reset({
      fullName: profile.fullName,
      email: profile.email,
      mobile: profile.mobile,
      college: profile.college,
      university: profile.university,
      degree: profile.degree,
      department: profile.department,
      academicYear: profile.academicYear,
      city: profile.city,
      state: profile.state,
      githubUrl: profile.githubUrl,
      linkedinUrl: profile.linkedinUrl,
      dietaryPreference: profile.dietaryPreference,
      emergencyContact: profile.emergencyContact,
    });
    setSkills(profile.skills);
    setAvatarPreview(profile.avatarDataUrl);
    setSkillsDirty(false);
  };

  const err = form.formState.errors;

  return (
    <>
      <PageIntro
        eyebrow="Identity Record"
        title="Participant Profile"
        description="Maintain your fictional demo participant details used across team rosters, submissions, and entry passes."
        actions={
          <div className="rounded-lg border border-[#00D4FF]/30 bg-[#10152B] px-3.5 py-2 text-right">
            <p className="font-mono text-[10px] text-[#A5AECB] uppercase">Completion</p>
            <p className="font-display text-lg font-bold text-[#00D4FF]">{completion}%</p>
          </div>
        }
      />

      <DemoNoticeBanner compact message="Use fictional demo information only. Changes persist strictly in browser localStorage." />

      {hasUnsaved ? (
        <div className="rounded-lg border border-[#FFC96C]/45 bg-[#FFC96C]/10 px-4 py-2.5 text-xs text-[#FFC96C]">
          You have unsaved profile changes. Click &ldquo;Save Profile&rdquo; or &ldquo;Cancel / Reset&rdquo;.
        </div>
      ) : null}

      <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Avatar & Skills */}
        <CmdCard accent="cyan" className="space-y-5 p-6 lg:col-span-4">
          <div className="flex flex-col items-center gap-3 text-center">
            {avatarPreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarPreview}
                alt="Participant avatar preview"
                className="h-24 w-24 rounded-2xl object-cover ring-2 ring-[#00D4FF]/45"
              />
            ) : (
              <span className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#00D4FF] font-display text-3xl font-bold text-[#050610]">
                {(profile.fullName || "DP").slice(0, 2).toUpperCase()}
              </span>
            )}
            <div>
              <p className="font-heading text-base font-semibold text-[#F4F4F5]">
                {profile.fullName}
              </p>
              <p className="font-mono text-xs text-[#FFC96C]">{profile.participantId}</p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => fileRef.current?.click()}
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              Upload Photo Preview
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => handleAvatarChange(e.target.files?.[0])}
            />
          </div>

          <div className="space-y-2 border-t border-white/10 pt-4">
            <label htmlFor="skill-add" className="font-mono text-[10px] tracking-[0.16em] text-[#00D4FF] uppercase">
              Technical Skills
            </label>
            <div className="flex gap-2">
              <Input
                id="skill-add"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="e.g., LangGraph, Rust"
              />
              <Button type="button" variant="outline" size="sm" onClick={addSkill} aria-label="Add skill">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {skills.length === 0 ? (
                <p className="text-xs text-[#A5AECB]">No skills added yet.</p>
              ) : (
                skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#7CEBFF]"
                  >
                    {skill}
                    <button
                      type="button"
                      aria-label={`Remove ${skill}`}
                      onClick={() => {
                        setSkills((prev) => prev.filter((s) => s !== skill));
                        setSkillsDirty(true);
                      }}
                      className="cursor-pointer hover:text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="space-y-1.5 border-t border-white/10 pt-4">
            <div className="flex justify-between font-mono text-[10px] text-[#A5AECB]">
              <span>Profile Completeness</span>
              <span className="text-[#00D4FF]">{completion}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#080A20]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#00D4FF]"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        </CmdCard>

        {/* Right Editable Fields */}
        <CmdCard accent="neutral" className="space-y-5 p-6 lg:col-span-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Full Name *" error={err.fullName?.message}>
              <Input {...form.register("fullName")} />
            </Field>
            <Field label="Email Address *" error={err.email?.message}>
              <Input type="email" {...form.register("email")} />
            </Field>
            <Field label="Mobile Number *" error={err.mobile?.message}>
              <Input {...form.register("mobile")} />
            </Field>
            <Field label="Emergency Contact *" error={err.emergencyContact?.message}>
              <Input {...form.register("emergencyContact")} placeholder="Name — Phone (Demo)" />
            </Field>
            <Field label="College Name *" error={err.college?.message}>
              <Input {...form.register("college")} />
            </Field>
            <Field label="University *" error={err.university?.message}>
              <Input {...form.register("university")} />
            </Field>
            <Field label="Degree *" error={err.degree?.message}>
              <Input {...form.register("degree")} placeholder="B.Tech / M.Tech / BCA" />
            </Field>
            <Field label="Department *" error={err.department?.message}>
              <Input {...form.register("department")} />
            </Field>
            <Field label="Academic Year *" error={err.academicYear?.message}>
              <select
                {...form.register("academicYear")}
                className="h-10 w-full rounded-md border border-input bg-[#080A20] px-3 text-sm text-[#F4F4F5] focus:border-[#00D4FF] focus:outline-none"
              >
                <option value="First Year">First Year</option>
                <option value="Second Year">Second Year</option>
                <option value="Third Year">Third Year</option>
                <option value="Final Year">Final Year</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </Field>
            <Field label="Dietary Preference (Optional)" error={err.dietaryPreference?.message}>
              <Input {...form.register("dietaryPreference")} placeholder="e.g., Vegetarian, Jain" />
            </Field>
            <Field label="City *" error={err.city?.message}>
              <Input {...form.register("city")} />
            </Field>
            <Field label="State *" error={err.state?.message}>
              <Input {...form.register("state")} />
            </Field>
            <Field label="GitHub Profile URL" error={err.githubUrl?.message}>
              <Input {...form.register("githubUrl")} placeholder="https://github.com/..." />
            </Field>
            <Field label="LinkedIn Profile URL" error={err.linkedinUrl?.message}>
              <Input {...form.register("linkedinUrl")} placeholder="https://linkedin.com/in/..." />
            </Field>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
            <Button type="button" variant="outline" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Cancel / Reset
            </Button>
            <Button type="submit" className="bg-[#2563EB] text-[#F4F4F5] hover:bg-[#1D4ED8]">
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              Save Profile
            </Button>
          </div>
        </CmdCard>
      </form>
    </>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="font-heading text-xs font-medium text-[#D8DCE8]">{label}</span>
      {children}
      {error ? <span className="block text-[11px] text-red-400">{error}</span> : null}
    </label>
  );
}
