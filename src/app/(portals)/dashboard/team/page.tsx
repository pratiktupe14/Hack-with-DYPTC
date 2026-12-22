"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Crown,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";
import { PROPOSED_DOMAINS } from "@/data/missions";
import { useParticipantStore } from "@/stores/participant-store";
import { useUIStore } from "@/stores/ui-store";
import { ParticipantShell } from "@/components/participant/participant-shell";
import {
  CmdCard,
  CopyButton,
  DemoNoticeBanner,
  PageIntro,
  StagePill,
} from "@/components/participant/participant-primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export default function ParticipantTeamPage() {
  const {
    team,
    incomingInvites,
    profile,
    createTeam,
    joinTeamByCode,
    inviteTeamMember,
    removeTeamMember,
    transferLeadership,
    leaveTeam,
    respondToInvite,
  } = useParticipantStore();
  const showToast = useUIStore((s) => s.showToast);

  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newTrack, setNewTrack] = useState(PROPOSED_DOMAINS[0]?.name ?? "Agentic AI and Automation");
  const [joinCode, setJoinCode] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<{ id: string; name: string } | null>(null);
  const [transferTarget, setTransferTarget] = useState<{ id: string; name: string } | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim().length < 2) {
      showToast({ title: "Team name too short", variant: "error" });
      return;
    }
    createTeam({ name: newName, description: newDesc, track: newTrack });
    setNewName("");
    setNewDesc("");
    showToast({ title: "Demo team created locally" });
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = joinTeamByCode(joinCode);
    showToast({ title: res.ok ? "Joined Demo Team" : "Invalid Code", description: res.message, variant: res.ok ? "default" : "error" });
    if (res.ok) setJoinCode("");
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.includes("@")) {
      showToast({ title: "Provide a valid name and email", variant: "error" });
      return;
    }
    const res = inviteTeamMember(inviteName, inviteEmail);
    showToast({ title: res.ok ? "Invite Recorded (Demo)" : "Cannot Invite", description: res.message, variant: res.ok ? "default" : "error" });
    if (res.ok) {
      setInviteName("");
      setInviteEmail("");
    }
  };

  const inviteLink = team ? `https://example.invalid/join?code=${team.inviteCode}` : "";

  const activeCount = team?.members.filter((m) => m.invitationStatus === "Active").length ?? 0;

  return (
    <ParticipantShell
      pageTitle="Team Management"
      breadcrumbs={[{ label: "Participant Dashboard", href: "/dashboard" }, { label: "Team" }]}
    >
      <PageIntro
        eyebrow="Squad Operations"
        title="Team Management"
        description={`Official team size rules: ${EVENT_CONFIG.fees.teamSizeLabel}. Management actions are gated to team leaders in this frontend demo.`}
      />

      <DemoNoticeBanner compact message="Invitations, codes, and team rosters are simulated locally. No invitation emails are dispatched." />

      {!team ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CmdCard accent="cyan" className="space-y-4 p-6">
            <h3 className="flex items-center gap-2 font-heading text-lg font-semibold text-[#F4F4F5]">
              <Plus className="h-4 w-4 text-[#00D4FF]" />
              Create a New Team
            </h3>
            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs text-[#D8DCE8]">Team Name *</label>
                <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g., Horizon Agents" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#D8DCE8]">Preferred Domain</label>
                <select
                  value={newTrack}
                  onChange={(e) => setNewTrack(e.target.value)}
                  className="h-10 w-full rounded-md border border-input bg-[#080A20] px-3 text-sm text-[#F4F4F5]"
                >
                  {PROPOSED_DOMAINS.map((d) => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#D8DCE8]">Description</label>
                <Textarea value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="What kind of Agentic AI system do you plan to build?" rows={3} />
              </div>
              <Button type="submit" className="w-full bg-[#2563EB] hover:bg-[#1D4ED8]">
                Create Demo Team
              </Button>
            </form>
          </CmdCard>

          <CmdCard accent="gold" className="space-y-4 p-6">
            <h3 className="flex items-center gap-2 font-heading text-lg font-semibold text-[#F4F4F5]">
              <Users className="h-4 w-4 text-[#FFC96C]" />
              Join via Invitation Code
            </h3>
            <form onSubmit={handleJoin} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs text-[#D8DCE8]">Demo Invitation Code</label>
                <Input value={joinCode} onChange={(e) => setJoinCode(e.target.value)} placeholder="HWD-DEMO-901X" />
              </div>
              <Button type="submit" variant="outline" className="w-full border-[#FFC96C]/45 text-[#FFC96C]">
                Join Demo Team
              </Button>
            </form>

            {incomingInvites.some((i) => i.status === "Pending") ? (
              <div className="space-y-2 border-t border-white/10 pt-4">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#00D4FF] uppercase">
                  Pending Incoming Invitations
                </p>
                {incomingInvites.map((inv) => (
                  <div key={inv.id} className="rounded-lg border border-white/10 bg-[#080A20] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-heading text-sm font-semibold text-[#F4F4F5]">{inv.teamName}</p>
                      <StagePill status={inv.status} />
                    </div>
                    <p className="mt-0.5 text-xs text-[#A5AECB]">
                      Invited by {inv.invitedBy} · {inv.sentAt}
                    </p>
                    {inv.status === "Pending" ? (
                      <div className="mt-2.5 flex gap-2">
                        <Button size="sm" onClick={() => respondToInvite(inv.id, true)} className="bg-[#2563EB]">
                          Accept
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => respondToInvite(inv.id, false)}>
                          Decline
                        </Button>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}
          </CmdCard>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Team Summary Card */}
          <CmdCard accent="cyan" className="p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[#FFC96C]">{team.id}</span>
                  <StagePill status={team.isLeader ? "Leader Permissions" : "Member View"} />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F4F4F5]">{team.name}</h3>
                <p className="max-w-2xl text-sm text-[#A5AECB]">{team.description || "No team description added."}</p>
                <p className="font-mono text-xs text-[#00D4FF]">
                  Domain Focus: {team.track} · Team Size Rules: {EVENT_CONFIG.fees.teamSizeLabel}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <CopyButton value={team.inviteCode} label={`Code: ${team.inviteCode}`} />
                <CopyButton value={inviteLink} label="Copy Demo Invite Link" />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setLeaveOpen(true)}
                  className="border-[#B91C1C]/45 text-red-300 hover:bg-[#B91C1C]/20"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Leave Team
                </Button>
              </div>
            </div>
          </CmdCard>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Members Roster */}
            <div className="space-y-4 lg:col-span-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {team.members.map((member) => (
                  <CmdCard key={member.id} accent={member.role === "Leader" ? "gold" : "neutral"} className="flex flex-col justify-between gap-4 p-5">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#080A20] font-mono text-xs font-bold text-[#00D4FF] ring-1 ring-white/10">
                            {member.name.slice(0, 2).toUpperCase()}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-heading text-sm font-semibold text-[#F4F4F5]">
                              {member.name}
                            </p>
                            <p className="truncate font-mono text-[10px] text-[#A5AECB]">
                              {member.email}
                            </p>
                          </div>
                        </div>
                        <StagePill status={member.invitationStatus} />
                      </div>
                      <p className="text-xs text-[#A5AECB]">{member.college}</p>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded border border-[#FFC96C]/35 bg-[#FFC96C]/10 px-2 py-0.5 font-mono text-[10px] text-[#FFC96C]">
                          {member.role === "Leader" ? <Crown className="h-3 w-3" /> : null}
                          {member.role}
                        </span>
                        {member.skills.map((sk) => (
                          <span key={sk} className="rounded border border-white/10 bg-[#080A20] px-2 py-0.5 font-mono text-[10px] text-[#D8DCE8]">
                            {sk}
                          </span>
                        ))}
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between font-mono text-[10px] text-[#A5AECB]">
                          <span>Profile Completion</span>
                          <span>{member.profileCompletion}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[#080A20]">
                          <div className="h-full bg-[#00D4FF]" style={{ width: `${member.profileCompletion}%` }} />
                        </div>
                      </div>
                    </div>

                    {team.isLeader && member.role !== "Leader" ? (
                      <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
                        {member.invitationStatus === "Active" ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setTransferTarget({ id: member.id, name: member.name })}
                          >
                            <Crown className="h-3 w-3" />
                            Make Leader
                          </Button>
                        ) : null}
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setRemoveTarget({ id: member.id, name: member.name })}
                          className="border-[#B91C1C]/40 text-red-300 hover:bg-[#B91C1C]/20"
                        >
                          <Trash2 className="h-3 w-3" />
                          Remove
                        </Button>
                      </div>
                    ) : null}
                  </CmdCard>
                ))}
              </div>
            </div>

            {/* Right Sidebar: Invite & Readiness */}
            <div className="space-y-4 lg:col-span-4">
              <CmdCard accent={team.isLeader ? "cyan" : "neutral"} className="space-y-3 p-5">
                <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-[#F4F4F5]">
                  <UserPlus className="h-4 w-4 text-[#00D4FF]" />
                  Invite Member
                </h3>
                {team.isLeader ? (
                  <form onSubmit={handleInvite} className="space-y-3">
                    <Input value={inviteName} onChange={(e) => setInviteName(e.target.value)} placeholder="Member full name (demo)" />
                    <Input type="email" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder="member.demo@example.edu" />
                    <Button type="submit" size="sm" className="w-full bg-[#2563EB] hover:bg-[#1D4ED8]">
                      Send Simulated Invite
                    </Button>
                  </form>
                ) : (
                  <p className="text-xs leading-relaxed text-[#A5AECB]">
                    Member permission active. Only the team leader can invite, remove members, or transfer leadership.
                  </p>
                )}
              </CmdCard>

              <CmdCard accent="neutral" className="space-y-3 p-5">
                <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-[#F4F4F5]">
                  <ShieldCheck className="h-4 w-4 text-[#FFC96C]" />
                  Readiness Checklist
                </h3>
                <ul className="space-y-2 text-xs text-[#D8DCE8]">
                  {[
                    { ok: Boolean(team.name), label: "Team name & ID assigned" },
                    { ok: Boolean(profile.fullName && profile.college), label: "Your profile essentials complete" },
                    { ok: activeCount >= 2, label: `Active members joined (${activeCount} active)` },
                    { ok: false, label: `Official min/max size (${EVENT_CONFIG.fees.teamSizeLabel})` },
                  ].map((item) => (
                    <li key={item.label} className="flex items-start gap-2">
                      <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${item.ok ? "text-[#00D4FF]" : "text-[#64748B]"}`} />
                      <span className={item.ok ? "text-[#F4F4F5]" : "text-[#A5AECB]"}>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </CmdCard>
            </div>
          </div>
        </div>
      )}

      <ConfirmationDialog
        open={leaveOpen}
        onOpenChange={setLeaveOpen}
        title="Leave Demo Team?"
        description="This removes you from the local demo team and resets mission selection."
        confirmLabel="Leave Team"
        destructive
        onConfirm={() => {
          leaveTeam();
          setLeaveOpen(false);
          showToast({ title: "Left demo team" });
        }}
      />

      <ConfirmationDialog
        open={Boolean(removeTarget)}
        onOpenChange={(open) => !open && setRemoveTarget(null)}
        title={`Remove ${removeTarget?.name ?? "member"}?`}
        description="Simulated local roster update only."
        confirmLabel="Remove"
        destructive
        onConfirm={() => {
          if (removeTarget) removeTeamMember(removeTarget.id);
          setRemoveTarget(null);
          showToast({ title: "Member removed locally" });
        }}
      />

      <ConfirmationDialog
        open={Boolean(transferTarget)}
        onOpenChange={(open) => !open && setTransferTarget(null)}
        title={`Transfer leadership to ${transferTarget?.name ?? "member"}?`}
        description="Your demo role will change to Team Member and leader-only controls will lock."
        confirmLabel="Transfer Leadership"
        onConfirm={() => {
          if (transferTarget) transferLeadership(transferTarget.id);
          setTransferTarget(null);
          showToast({ title: "Leadership transferred locally" });
        }}
      />
    </ParticipantShell>
  );
}
