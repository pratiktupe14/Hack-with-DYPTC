"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Edit3,
  FileUp,
  Info,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  UserPlus,
} from "lucide-react";
import { PROPOSED_DOMAINS } from "@/data/missions";
import {
  DEV_TEAM_SIZE_CONFIG,
  INITIAL_WIZARD_VALUES,
  memberSchema,
  registrationWizardSchema,
  validateProposalFile,
  type MemberFormValues,
  type RegistrationWizardValues,
} from "@/lib/validation/registration";
import { mockRegistrationService } from "@/services/mock/registration-service";
import { CINEMATIC_EASE } from "@/lib/animations";
import { Container } from "@/components/shared/container";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SpiderBackdrop } from "./spider-backdrop";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 0, code: "01", title: "Account Details", subtitle: "Contact info (no passwords)" },
  { id: 1, code: "02", title: "Team Details", subtitle: "Squad & domain selection" },
  { id: 2, code: "03", title: "Team Leader", subtitle: "Primary coordinator profile" },
  { id: 3, code: "04", title: "Team Members", subtitle: "Add, edit, or remove" },
  { id: 4, code: "05", title: "Project Proposal", subtitle: "Abstract, links & deck UI" },
  { id: 5, code: "06", title: "Review & Submit", subtitle: "Local demo confirmation" },
] as const;

const ACADEMIC_YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Postgraduate"];
const OPTIONAL_TRACK_LABELS = [
  "Multi-Agent Systems Track",
  "Applied Safety & Evaluation Track",
  "Open Innovation Track",
];

function createEmptyMember(): MemberFormValues {
  return {
    id: `mem-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    fullName: "",
    email: "",
    phone: "",
    college: "",
    department: "",
    academicYear: "",
    githubUrl: "",
    linkedinUrl: "",
  };
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 text-xs text-red-400">
      {message}
    </p>
  );
}

export function RegistrationWizard({ isPreviewMode = false }: { isPreviewMode?: boolean }) {
  const [step, setStep] = useState(0);
  const [demoComplete, setDemoComplete] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [memberDraft, setMemberDraft] = useState<MemberFormValues>(createEmptyMember);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [memberError, setMemberError] = useState<string | null>(null);

  const form = useForm<RegistrationWizardValues>({
    resolver: zodResolver(registrationWizardSchema),
    defaultValues: INITIAL_WIZARD_VALUES,
    mode: "onChange",
  });

  const {
    register,
    control,
    trigger,
    setValue,
    getValues,
    reset,
    handleSubmit,
    formState: { errors },
  } = form;

  const values = useWatch({ control }) as RegistrationWizardValues;
  const members = values.members ?? [];
  const teamSizeLimit = values.team?.teamSize ?? 3;
  const maxAdditionalMembers = Math.max(0, teamSizeLimit - 1);

  const validateCurrentStep = async (): Promise<boolean> => {
    if (step === 0) return trigger("account");
    if (step === 1) return trigger("team");
    if (step === 2) return trigger("leader");
    if (step === 3) {
      const totalWithLeader = 1 + members.length;
      if (totalWithLeader > teamSizeLimit) {
        setMemberError(`Team exceeds configured dev size limit (${teamSizeLimit}). Remove extra members.`);
        return false;
      }
      setMemberError(null);
      return true;
    }
    if (step === 4) return trigger("proposal");
    return true;
  };

  const handleNext = async () => {
    const valid = await validateCurrentStep();
    if (!valid) return;
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const handlePrev = () => {
    setStep((s) => Math.max(0, s - 1));
  };

  const handleSaveMember = () => {
    setMemberError(null);
    const parsed = memberSchema.safeParse(memberDraft);
    if (!parsed.success) {
      setMemberError(parsed.error.issues[0]?.message ?? "Check member details.");
      return;
    }

    const candidateEmail = parsed.data.email.toLowerCase();
    const leaderEmail = getValues("leader.email").trim().toLowerCase();
    if (leaderEmail && candidateEmail === leaderEmail) {
      setMemberError("Member email cannot duplicate the Team Leader email.");
      return;
    }

    const duplicate = members.some(
      (m) => m.id !== editingMemberId && m.email.toLowerCase() === candidateEmail
    );
    if (duplicate) {
      setMemberError("Duplicate email detected: another team member already uses this email.");
      return;
    }

    if (!editingMemberId && members.length >= maxAdditionalMembers) {
      setMemberError(
        `Capacity reached for team size ${teamSizeLimit} (1 leader + ${maxAdditionalMembers} members).`
      );
      return;
    }

    if (editingMemberId) {
      setValue(
        "members",
        members.map((m) => (m.id === editingMemberId ? parsed.data : m)),
        { shouldValidate: true }
      );
      setEditingMemberId(null);
    } else {
      setValue("members", [...members, parsed.data], { shouldValidate: true });
    }
    setMemberDraft(createEmptyMember());
  };

  const handleEditMember = (member: MemberFormValues) => {
    setMemberDraft(member);
    setEditingMemberId(member.id);
    setMemberError(null);
  };

  const handleRemoveMember = (id: string) => {
    const current = getValues("members") ?? [];
    setValue(
      "members",
      current.filter((m) => m.id !== id),
      { shouldValidate: true, shouldDirty: true }
    );
    if (editingMemberId === id) {
      setEditingMemberId(null);
      setMemberDraft(createEmptyMember());
    }
    setMemberError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const err = validateProposalFile(file);
    if (err) {
      setFileError(err);
      setValue("proposal.attachmentMeta", null);
      e.target.value = "";
      return;
    }
    setValue(
      "proposal.attachmentMeta",
      { name: file.name, sizeBytes: file.size, mimeType: file.type || "application/octet-stream" },
      { shouldValidate: true }
    );
  };

  const onSubmit = async (data: RegistrationWizardValues) => {
    await mockRegistrationService.previewSubmission({
      account: data.account,
      team: {
        teamName: data.team.teamName,
        institution: data.team.collegeName,
        city: data.team.city,
        state: data.team.state,
        preferredDomain: data.team.domain,
      },
      leader: {
        fullName: data.leader.fullName,
        email: data.leader.email,
        phone: data.leader.phone,
        institution: data.leader.college,
        department: data.leader.department,
        yearOfStudy: data.leader.academicYear,
        githubUrl: data.leader.githubUrl,
        linkedinUrl: data.leader.linkedinUrl,
      },
      members: data.members.map((m) => ({
        fullName: m.fullName,
        email: m.email,
        phone: m.phone,
        institution: m.college,
        department: m.department,
        yearOfStudy: m.academicYear,
        githubUrl: m.githubUrl,
        linkedinUrl: m.linkedinUrl,
      })),
      proposal: {
        projectTitle: data.proposal.projectTitle,
        abstract: data.proposal.proposedSolution,
        techStack: data.proposal.techStack,
        attachmentName: data.proposal.attachmentMeta?.name ?? "",
      },
      agreements: {
        rulesAccepted: data.rulesAccepted,
        privacyAccepted: data.rulesAccepted,
      },
    });
    setDemoComplete(true);
  };

  const handleResetDemo = () => {
    reset(INITIAL_WIZARD_VALUES);
    setStep(0);
    setDemoComplete(false);
    setFileError(null);
    setMemberError(null);
    setEditingMemberId(null);
    setMemberDraft(createEmptyMember());
  };

  const toggleOptionalTrack = (track: string) => {
    const current = getValues("proposal.optionalTracks");
    const next = current.includes(track)
      ? current.filter((t) => t !== track)
      : [...current, track];
    setValue("proposal.optionalTracks", next);
  };

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32">
      <SpiderBackdrop />

      <Container className="relative z-10 space-y-8">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="crimson">Open Mode · Frontend Demo Only</Badge>
            {isPreviewMode ? <Badge variant="blue">Isolated Dev Preview</Badge> : null}
          </div>
          <h1 className="font-display text-3xl font-black tracking-tight text-platinum-white sm:text-5xl">
            Team Registration <span className="text-red-400">Wizard</span>
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Interactive 6-step registration interface built with React Hook Form & Zod. Use synthetic test data only — zero personal information is saved to localStorage or sent to any server.
          </p>
        </div>

        {/* Mobile progress indicator */}
        <div className="rounded-xl border border-border bg-surface-1/85 p-4 lg:hidden">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono uppercase tracking-wider text-blue-300">
              Step {STEPS[step].code} / 06
            </span>
            <span className="font-heading font-semibold text-platinum-white">
              {STEPS[step].title}
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-500 to-blue-500 transition-all duration-300"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Progress Sidebar */}
          <aside aria-label="Registration steps" className="hidden lg:col-span-4 lg:block">
            <HolographicCard className="sticky top-24 space-y-2 border-blue-500/25 p-5">
              <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Application Progress
              </p>
              {STEPS.map((s) => {
                const isActive = s.id === step;
                const isDone = s.id < step || demoComplete;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => (s.id <= step ? setStep(s.id) : undefined)}
                    disabled={s.id > step && !demoComplete}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors",
                      isActive
                        ? "border-red-500/50 bg-red-500/12 text-platinum-white"
                        : isDone
                          ? "cursor-pointer border-blue-500/35 bg-blue-500/10 text-platinum-white"
                          : "cursor-not-allowed border-transparent text-muted-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] font-bold",
                        isActive
                          ? "border-red-400 bg-red-500/25 text-red-200"
                          : isDone
                            ? "border-blue-400 bg-blue-500/25 text-blue-200"
                            : "border-border bg-surface-0 text-muted-foreground"
                      )}
                    >
                      {isDone && !isActive ? <Check className="h-3.5 w-3.5" /> : s.code}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-xs font-semibold">{s.title}</p>
                      <p className="truncate text-[11px] text-muted-foreground">{s.subtitle}</p>
                    </div>
                  </button>
                );
              })}
              <div className="pt-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="w-full text-muted-foreground hover:text-red-300"
                  onClick={() => setResetDialogOpen(true)}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Demo Draft
                </Button>
              </div>
            </HolographicCard>
          </aside>

          {/* Main Wizard Form */}
          <div className="lg:col-span-8">
            <HolographicCard className="border-blue-500/25 p-5 sm:p-8">
              {demoComplete ? (
                <div className="space-y-5 py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-blue-400/50 bg-blue-500/20 text-blue-300">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-platinum-white sm:text-3xl">
                    Demo Application Completed
                  </h2>
                  <p className="mx-auto max-w-lg text-sm leading-relaxed text-blue-100">
                    Demo application completed. No actual registration has been submitted.
                  </p>
                  <p className="mx-auto max-w-md text-xs text-muted-foreground">
                    No official registration confirmation, payment receipt, or participant ID has been generated. Backend integration will be added in a later stage.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <Button variant="cinematic" onClick={() => setDemoComplete(false)}>
                      Return to Review
                    </Button>
                    <Button variant="outline" onClick={() => setResetDialogOpen(true)}>
                      Start Fresh Demo
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
                      className="space-y-5"
                    >
                      <div className="border-b border-border pb-4">
                        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-red-400">
                          Step {STEPS[step].code} of 06
                        </p>
                        <h2 className="mt-1 font-display text-xl font-bold text-platinum-white sm:text-2xl">
                          {STEPS[step].title}
                        </h2>
                      </div>

                      {/* STEP 01 */}
                      {step === 0 ? (
                        <div className="space-y-4">
                          <div className="flex items-start gap-2.5 rounded-lg border border-blue-500/30 bg-blue-500/10 p-3 text-xs text-blue-100">
                            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                            <span>
                              Future authentication integration placeholder (Supabase Auth). Do not enter passwords or real personal credentials in this frontend demo.
                            </span>
                          </div>
                          <div>
                            <label htmlFor="acc-name" className="mb-1.5 block text-xs font-medium">
                              Full Name *
                            </label>
                            <Input id="acc-name" {...register("account.fullName")} placeholder="e.g. Demo Builder" />
                            <FieldError message={errors.account?.fullName?.message} />
                          </div>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label htmlFor="acc-email" className="mb-1.5 block text-xs font-medium">
                                Email Address *
                              </label>
                              <Input id="acc-email" type="email" {...register("account.email")} placeholder="demo@example.edu" />
                              <FieldError message={errors.account?.email?.message} />
                            </div>
                            <div>
                              <label htmlFor="acc-phone" className="mb-1.5 block text-xs font-medium">
                                Mobile Number *
                              </label>
                              <Input id="acc-phone" type="tel" {...register("account.phone")} placeholder="9876543210" />
                              <FieldError message={errors.account?.phone?.message} />
                            </div>
                          </div>
                        </div>
                      ) : null}

                      {/* STEP 02 */}
                      {step === 1 ? (
                        <div className="space-y-4">
                          <div className="flex items-start gap-2.5 rounded-lg border border-fire-orange/40 bg-fire-orange/10 p-3 text-xs text-orange-100">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-fire-orange" aria-hidden="true" />
                            <span>
                              Team size is <strong>pending confirmation</strong>. Dev preview allows {DEV_TEAM_SIZE_CONFIG.min}–{DEV_TEAM_SIZE_CONFIG.max} members for UI testing only.
                            </span>
                          </div>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label htmlFor="team-name" className="mb-1.5 block text-xs font-medium">
                                Team Name *
                              </label>
                              <Input id="team-name" {...register("team.teamName")} placeholder="e.g. Vector Agents" />
                              <FieldError message={errors.team?.teamName?.message} />
                            </div>
                            <div>
                              <label htmlFor="team-college" className="mb-1.5 block text-xs font-medium">
                                College Name *
                              </label>
                              <Input id="team-college" {...register("team.collegeName")} placeholder="e.g. Demo Institute of Technology" />
                              <FieldError message={errors.team?.collegeName?.message} />
                            </div>
                            <div>
                              <label htmlFor="team-state" className="mb-1.5 block text-xs font-medium">
                                State *
                              </label>
                              <Input id="team-state" {...register("team.state")} />
                              <FieldError message={errors.team?.state?.message} />
                            </div>
                            <div>
                              <label htmlFor="team-city" className="mb-1.5 block text-xs font-medium">
                                City *
                              </label>
                              <Input id="team-city" {...register("team.city")} placeholder="e.g. Kolhapur" />
                              <FieldError message={errors.team?.city?.message} />
                            </div>
                            <div>
                              <label htmlFor="team-size" className="mb-1.5 block text-xs font-medium">
                                Team Size (Dev Configurable) *
                              </label>
                              <Select
                                value={String(teamSizeLimit)}
                                onValueChange={(v) => setValue("team.teamSize", Number(v), { shouldValidate: true })}
                              >
                                <SelectTrigger id="team-size">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="2">2 Members (Dev)</SelectItem>
                                  <SelectItem value="3">3 Members (Dev)</SelectItem>
                                  <SelectItem value="4">4 Members (Dev)</SelectItem>
                                </SelectContent>
                              </Select>
                              <FieldError message={errors.team?.teamSize?.message} />
                            </div>
                            <div>
                              <label htmlFor="team-domain" className="mb-1.5 block text-xs font-medium">
                                Proposed Domain *
                              </label>
                              <Select
                                value={values.team?.domain ?? ""}
                                onValueChange={(v) => setValue("team.domain", v, { shouldValidate: true })}
                              >
                                <SelectTrigger id="team-domain">
                                  <SelectValue placeholder="Choose a domain" />
                                </SelectTrigger>
                                <SelectContent>
                                  {PROPOSED_DOMAINS.map((d) => (
                                    <SelectItem key={d.id} value={d.name}>
                                      {d.number}. {d.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FieldError message={errors.team?.domain?.message} />
                            </div>
                          </div>
                          <div>
                            <label htmlFor="team-ps" className="mb-1.5 block text-xs font-medium">
                              Selected Problem Statement *
                            </label>
                            <Input id="team-ps" {...register("team.problemStatementId")} />
                            <p className="mt-1 text-[11px] text-muted-foreground">
                              Official problem statements are unpublished; keep placeholder for demo validation.
                            </p>
                            <FieldError message={errors.team?.problemStatementId?.message} />
                          </div>
                        </div>
                      ) : null}

                      {/* STEP 03 */}
                      {step === 2 ? (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="lead-name" className="mb-1.5 block text-xs font-medium">
                              Leader Full Name *
                            </label>
                            <Input id="lead-name" {...register("leader.fullName")} placeholder="e.g. Demo Leader" />
                            <FieldError message={errors.leader?.fullName?.message} />
                          </div>
                          <div>
                            <label htmlFor="lead-email" className="mb-1.5 block text-xs font-medium">
                              Email Address *
                            </label>
                            <Input id="lead-email" type="email" {...register("leader.email")} placeholder="leader@example.edu" />
                            <FieldError message={errors.leader?.email?.message} />
                          </div>
                          <div>
                            <label htmlFor="lead-phone" className="mb-1.5 block text-xs font-medium">
                              Mobile Number *
                            </label>
                            <Input id="lead-phone" type="tel" {...register("leader.phone")} placeholder="9876543210" />
                            <FieldError message={errors.leader?.phone?.message} />
                          </div>
                          <div>
                            <label htmlFor="lead-college" className="mb-1.5 block text-xs font-medium">
                              College *
                            </label>
                            <Input id="lead-college" {...register("leader.college")} placeholder="Demo Institute" />
                            <FieldError message={errors.leader?.college?.message} />
                          </div>
                          <div>
                            <label htmlFor="lead-dept" className="mb-1.5 block text-xs font-medium">
                              Department *
                            </label>
                            <Input id="lead-dept" {...register("leader.department")} placeholder="Computer Engineering" />
                            <FieldError message={errors.leader?.department?.message} />
                          </div>
                          <div>
                            <label htmlFor="lead-year" className="mb-1.5 block text-xs font-medium">
                              Academic Year *
                            </label>
                            <Select
                              value={values.leader?.academicYear ?? ""}
                              onValueChange={(v) => setValue("leader.academicYear", v, { shouldValidate: true })}
                            >
                              <SelectTrigger id="lead-year">
                                <SelectValue placeholder="Select year" />
                              </SelectTrigger>
                              <SelectContent>
                                {ACADEMIC_YEARS.map((y) => (
                                  <SelectItem key={y} value={y}>{y}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FieldError message={errors.leader?.academicYear?.message} />
                          </div>
                          <div>
                            <label htmlFor="lead-gh" className="mb-1.5 block text-xs font-medium">
                              GitHub Profile (Optional)
                            </label>
                            <Input id="lead-gh" {...register("leader.githubUrl")} placeholder="https://github.com/username" />
                            <FieldError message={errors.leader?.githubUrl?.message} />
                          </div>
                          <div>
                            <label htmlFor="lead-li" className="mb-1.5 block text-xs font-medium">
                              LinkedIn Profile (Optional)
                            </label>
                            <Input id="lead-li" {...register("leader.linkedinUrl")} placeholder="https://linkedin.com/in/username" />
                            <FieldError message={errors.leader?.linkedinUrl?.message} />
                          </div>
                        </div>
                      ) : null}

                      {/* STEP 04 */}
                      {step === 3 ? (
                        <div className="space-y-5">
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface-0/70 px-4 py-3 text-xs">
                            <span className="text-platinum-white">
                              Capacity: <strong>{1 + members.length}</strong> / {teamSizeLimit} (1 Leader + up to {maxAdditionalMembers} Members)
                            </span>
                            <Badge variant="neutral">Email invites unavailable until backend</Badge>
                          </div>

                          {/* Leader pill */}
                          <div className="flex items-center justify-between rounded-lg border border-metallic-gold/35 bg-metallic-gold/10 px-4 py-3 text-xs">
                            <div>
                              <span className="font-mono text-[10px] uppercase text-metallic-gold">Team Leader</span>
                              <p className="font-heading text-sm font-semibold text-platinum-white">
                                {values.leader?.fullName || "Unnamed Leader"}
                              </p>
                              <p className="text-muted-foreground">{values.leader?.email || "No email set yet"}</p>
                            </div>
                          </div>

                          {/* Added members list */}
                          {members.length > 0 ? (
                            <ul className="space-y-2.5">
                              {members.map((m) => (
                                <li
                                  key={m.id}
                                  className="flex flex-col justify-between gap-3 rounded-lg border border-border bg-surface-0/80 p-3.5 sm:flex-row sm:items-center"
                                >
                                  <div className="min-w-0">
                                    <p className="font-heading text-sm font-semibold text-platinum-white">{m.fullName}</p>
                                    <p className="truncate text-xs text-muted-foreground">
                                      {m.email} · {m.department} ({m.academicYear})
                                    </p>
                                  </div>
                                  <div className="flex shrink-0 gap-2">
                                    <Button type="button" variant="outline" size="sm" onClick={() => handleEditMember(m)}>
                                      <Pencil className="h-3.5 w-3.5" />
                                      Edit
                                    </Button>
                                    <Button type="button" variant="destructive" size="sm" onClick={() => handleRemoveMember(m.id)}>
                                      <Trash2 className="h-3.5 w-3.5" />
                                      Remove
                                    </Button>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="rounded-lg border border-dashed border-border py-5 text-center text-xs text-muted-foreground">
                              No additional members added yet. Use the form below to add teammates.
                            </p>
                          )}

                          {/* Add/Edit Member Form */}
                          <div className="space-y-3 rounded-xl border border-border bg-surface-2/60 p-4">
                            <p className="flex items-center gap-2 font-heading text-xs font-semibold uppercase tracking-wider text-blue-300">
                              <UserPlus className="h-4 w-4" aria-hidden="true" />
                              {editingMemberId ? "Edit Team Member" : "Add Team Member"}
                            </p>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              <Input
                                aria-label="Member full name"
                                placeholder="Full name *"
                                value={memberDraft.fullName}
                                onChange={(e) => setMemberDraft({ ...memberDraft, fullName: e.target.value })}
                              />
                              <Input
                                aria-label="Member email"
                                type="email"
                                placeholder="Email address *"
                                value={memberDraft.email}
                                onChange={(e) => setMemberDraft({ ...memberDraft, email: e.target.value })}
                              />
                              <Input
                                aria-label="Member phone"
                                type="tel"
                                placeholder="Mobile number *"
                                value={memberDraft.phone}
                                onChange={(e) => setMemberDraft({ ...memberDraft, phone: e.target.value })}
                              />
                              <Input
                                aria-label="Member college"
                                placeholder="College *"
                                value={memberDraft.college}
                                onChange={(e) => setMemberDraft({ ...memberDraft, college: e.target.value })}
                              />
                              <Input
                                aria-label="Member department"
                                placeholder="Department *"
                                value={memberDraft.department}
                                onChange={(e) => setMemberDraft({ ...memberDraft, department: e.target.value })}
                              />
                              <Select
                                value={memberDraft.academicYear}
                                onValueChange={(v) => setMemberDraft({ ...memberDraft, academicYear: v })}
                              >
                                <SelectTrigger aria-label="Member academic year">
                                  <SelectValue placeholder="Academic year *" />
                                </SelectTrigger>
                                <SelectContent>
                                  {ACADEMIC_YEARS.map((y) => (
                                    <SelectItem key={y} value={y}>{y}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            {memberError ? <FieldError message={memberError} /> : null}
                            <div className="flex flex-wrap gap-2">
                              <Button type="button" size="sm" variant="secondary" onClick={handleSaveMember}>
                                <Plus className="h-3.5 w-3.5" />
                                {editingMemberId ? "Update Member" : "Add Member"}
                              </Button>
                              {editingMemberId ? (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => {
                                    setEditingMemberId(null);
                                    setMemberDraft(createEmptyMember());
                                  }}
                                >
                                  Cancel Edit
                                </Button>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      ) : null}

                      {/* STEP 05 */}
                      {step === 4 ? (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label htmlFor="prop-title" className="mb-1.5 block text-xs font-medium">
                                Project Title *
                              </label>
                              <Input id="prop-title" {...register("proposal.projectTitle")} placeholder="e.g. Autonomous Ops Planner" />
                              <FieldError message={errors.proposal?.projectTitle?.message} />
                            </div>
                            <div>
                              <label htmlFor="prop-ps" className="mb-1.5 block text-xs font-medium">
                                Problem Statement Summary *
                              </label>
                              <Input id="prop-ps" {...register("proposal.problemStatement")} placeholder="Summary reference" />
                              <FieldError message={errors.proposal?.problemStatement?.message} />
                            </div>
                          </div>
                          <div>
                            <label htmlFor="prop-desc" className="mb-1.5 block text-xs font-medium">
                              Problem Description *
                            </label>
                            <Textarea id="prop-desc" {...register("proposal.problemDescription")} placeholder="Explain the problem clearly (min 20 chars)..." />
                            <FieldError message={errors.proposal?.problemDescription?.message} />
                          </div>
                          <div>
                            <label htmlFor="prop-sol" className="mb-1.5 block text-xs font-medium">
                              Proposed Solution *
                            </label>
                            <Textarea id="prop-sol" {...register("proposal.proposedSolution")} placeholder="Describe your Agentic AI approach (min 20 chars)..." />
                            <FieldError message={errors.proposal?.proposedSolution?.message} />
                          </div>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label htmlFor="prop-inn" className="mb-1.5 block text-xs font-medium">
                                Innovation *
                              </label>
                              <Input id="prop-inn" {...register("proposal.innovation")} placeholder="Key differentiator" />
                              <FieldError message={errors.proposal?.innovation?.message} />
                            </div>
                            <div>
                              <label htmlFor="prop-stack" className="mb-1.5 block text-xs font-medium">
                                Technology Stack *
                              </label>
                              <Input id="prop-stack" {...register("proposal.techStack")} placeholder="Python, Next.js, LangGraph" />
                              <FieldError message={errors.proposal?.techStack?.message} />
                            </div>
                            <div>
                              <label htmlFor="prop-arch" className="mb-1.5 block text-xs font-medium">
                                Architecture *
                              </label>
                              <Input id="prop-arch" {...register("proposal.architecture")} placeholder="Planner → Tool Runner → Verifier" />
                              <FieldError message={errors.proposal?.architecture?.message} />
                            </div>
                            <div>
                              <label htmlFor="prop-impact" className="mb-1.5 block text-xs font-medium">
                                Expected Impact *
                              </label>
                              <Input id="prop-impact" {...register("proposal.expectedImpact")} placeholder="Measurable outcome goal" />
                              <FieldError message={errors.proposal?.expectedImpact?.message} />
                            </div>
                            <div>
                              <label htmlFor="prop-gh" className="mb-1.5 block text-xs font-medium">
                                GitHub Repository URL *
                              </label>
                              <Input id="prop-gh" {...register("proposal.githubRepoUrl")} placeholder="https://github.com/org/repo" />
                              <FieldError message={errors.proposal?.githubRepoUrl?.message} />
                            </div>
                            <div>
                              <label htmlFor="prop-video" className="mb-1.5 block text-xs font-medium">
                                Demo Video URL (Optional)
                              </label>
                              <Input id="prop-video" {...register("proposal.demoVideoUrl")} placeholder="https://example.com/demo" />
                              <FieldError message={errors.proposal?.demoVideoUrl?.message} />
                            </div>
                          </div>

                          {/* Local PPT upload UI */}
                          <div className="space-y-2 rounded-xl border border-dashed border-blue-500/40 bg-surface-0/60 p-4">
                            <label htmlFor="prop-file" className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-platinum-white">
                              <FileUp className="h-4 w-4 text-blue-400" aria-hidden="true" />
                              <span>Attach Presentation Deck (.ppt, .pptx, .pdf — max 10 MB, local preview only)</span>
                            </label>
                            <Input
                              id="prop-file"
                              type="file"
                              accept=".ppt,.pptx,.pdf"
                              onChange={handleFileChange}
                              className="cursor-pointer file:mr-3 file:rounded file:border-0 file:bg-blue-500/20 file:px-2.5 file:py-1 file:text-xs file:text-blue-200"
                            />
                            {fileError ? <FieldError message={fileError} /> : null}
                            {values.proposal?.attachmentMeta ? (
                              <p className="font-mono text-xs text-blue-200">
                                Local preview attached: {values.proposal.attachmentMeta.name} (
                                {(values.proposal.attachmentMeta.sizeBytes / 1024).toFixed(1)} KB) — not uploaded.
                              </p>
                            ) : null}
                          </div>

                          {/* Optional tracks */}
                          <div className="space-y-2">
                            <p className="text-xs font-medium text-platinum-white/90">
                              Optional Technology Tracks (Generic Unsponsored Labels)
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {OPTIONAL_TRACK_LABELS.map((track) => {
                                const selected = (values.proposal?.optionalTracks ?? []).includes(track);
                                return (
                                  <button
                                    key={track}
                                    type="button"
                                    aria-pressed={selected}
                                    onClick={() => toggleOptionalTrack(track)}
                                    className={cn(
                                      "cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors",
                                      selected
                                        ? "border-blue-400 bg-blue-500/20 text-blue-100"
                                        : "border-border bg-surface-0 text-muted-foreground hover:text-platinum-white"
                                    )}
                                  >
                                    {track}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      ) : null}

                      {/* STEP 06: Review & Submit */}
                      {step === 5 ? (
                        <div className="space-y-4">
                          {[
                            {
                              title: "Account Details",
                              stepIdx: 0,
                              lines: [
                                `${values.account?.fullName} (${values.account?.email})`,
                                `Phone: ${values.account?.phone}`,
                              ],
                            },
                            {
                              title: "Team Details",
                              stepIdx: 1,
                              lines: [
                                `${values.team?.teamName} · ${values.team?.collegeName}`,
                                `${values.team?.city}, ${values.team?.state} · Size: ${values.team?.teamSize} (dev preview)`,
                                `Domain: ${values.team?.domain} · PS: ${values.team?.problemStatementId}`,
                              ],
                            },
                            {
                              title: "Team Leader",
                              stepIdx: 2,
                              lines: [
                                `${values.leader?.fullName} (${values.leader?.email})`,
                                `${values.leader?.department}, ${values.leader?.academicYear} · ${values.leader?.college}`,
                              ],
                            },
                            {
                              title: `Team Members (${members.length})`,
                              stepIdx: 3,
                              lines:
                                members.length > 0
                                  ? members.map((m) => `${m.fullName} — ${m.email} (${m.academicYear})`)
                                  : ["No additional members listed"],
                            },
                            {
                              title: "Project Proposal",
                              stepIdx: 4,
                              lines: [
                                `Title: ${values.proposal?.projectTitle}`,
                                `Stack: ${values.proposal?.techStack}`,
                                `Repo: ${values.proposal?.githubRepoUrl}`,
                                values.proposal?.attachmentMeta
                                  ? `Attachment (local preview): ${values.proposal.attachmentMeta.name}`
                                  : "No deck attached",
                              ],
                            },
                          ].map((block) => (
                            <div
                              key={block.title}
                              className="flex items-start justify-between gap-4 rounded-xl border border-border bg-surface-0/75 p-4"
                            >
                              <div className="min-w-0 space-y-1 text-xs">
                                <h3 className="font-heading text-sm font-semibold text-platinum-white">
                                  {block.title}
                                </h3>
                                {block.lines.map((line, i) => (
                                  <p key={i} className="truncate text-muted-foreground">
                                    {line}
                                  </p>
                                ))}
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => setStep(block.stepIdx)}
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                                Edit
                              </Button>
                            </div>
                          ))}

                          <div className="flex items-start gap-3 rounded-xl border border-red-500/35 bg-red-500/10 p-4">
                            <Checkbox
                              id="rules-ack"
                              checked={Boolean(values.rulesAccepted)}
                              onCheckedChange={(v) =>
                                setValue("rulesAccepted", v === true, { shouldValidate: true })
                              }
                            />
                            <label htmlFor="rules-ack" className="text-xs leading-relaxed text-platinum-white/90">
                              I acknowledge this is a frontend-only demo preview and accept the draft competition rules placeholder. No real registration will be submitted.
                            </label>
                          </div>
                          <FieldError message={errors.rulesAccepted?.message} />
                        </div>
                      ) : null}
                    </motion.div>
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handlePrev}
                      disabled={step === 0}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Previous
                    </Button>

                    {step < STEPS.length - 1 ? (
                      <Button type="button" variant="cinematic" onClick={handleNext}>
                        Next Step
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button type="submit" variant="gold">
                        Complete Demo Review
                        <CheckCircle2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </form>
              )}
            </HolographicCard>
          </div>
        </div>
      </Container>

      <ConfirmationDialog
        open={resetDialogOpen}
        onOpenChange={setResetDialogOpen}
        title="Reset demo registration draft?"
        description="This clears all synthetic values currently entered in memory."
        confirmLabel="Reset Draft"
        destructive
        onConfirm={handleResetDemo}
      />
    </section>
  );
}
