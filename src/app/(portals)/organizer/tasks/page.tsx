"use client";

import { useState } from "react";
import { Calendar, CheckSquare, LayoutGrid, List, Plus, RotateCcw } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import type { OperationsTask, TaskStatus } from "@/types/admin";
import { OrganizerShell } from "@/components/organizer/organizer-shell";
import {
  ManagementCard,
  ManagementField,
  ManagementModal,
  ManagementStatusBadge,
} from "@/components/management/management-primitives";

const STATUSES: TaskStatus[] = [
  "Backlog",
  "Assigned",
  "In Progress",
  "Blocked",
  "Under Review",
  "Completed",
  "Cancelled",
];

export default function OrganizerTasksPage() {
  const {
    tasks,
    committees,
    organizerProfile,
    upsertTask,
    moveTaskStatus,
    toggleTaskChecklist,
    addTaskComment,
    reopenTask,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [view, setView] = useState<"kanban" | "list" | "calendar">("kanban");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [selected, setSelected] = useState<OperationsTask | null>(null);
  const [commentText, setCommentText] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    committee: committees[0]?.name ?? "Operations Team",
    assigneeName: "Volunteer Slot #01",
    assigneeType: "Organizer" as "Organizer" | "Volunteer",
    priority: "Normal" as OperationsTask["priority"],
    deadline: "2027-02-15",
    attachmentName: "",
  });

  const activeSelected = selected ? tasks.find((t) => t.id === selected.id) ?? null : null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    upsertTask({
      id: `TSK-${Math.floor(200 + Math.random() * 799)}`,
      title: form.title.trim(),
      description: form.description.trim(),
      committee: form.committee,
      assigneeName: form.assigneeName,
      assigneeType: form.assigneeType,
      priority: form.priority,
      status: "Assigned",
      deadline: form.deadline,
      overdue: false,
      attachmentName: form.attachmentName || null,
      checklist: [{ id: `ck-${Date.now()}`, text: "Initial verification", done: false }],
      comments: [],
      history: [`Created by ${organizerProfile.fullName}`],
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    setCreateOpen(false);
    setForm((p) => ({ ...p, title: "", description: "", attachmentName: "" }));
    showToast({ title: "Task created & synced with Admin" });
  };

  return (
    <OrganizerShell
      pageTitle="Task Management"
      breadcrumbs={[{ label: "Organizer", href: "/organizer" }, { label: "Tasks" }]}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F97316] uppercase">
            Cross-Committee Execution
          </p>
          <h2 className="mgmt-heading text-xl sm:text-2xl">Task Board &amp; Tracker</h2>
          <p className="text-xs text-[#475569]">
            Drag and drop across Kanban columns, inspect checklists, comment, reopen completed work, and sync live with Admin.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="inline-flex rounded-[10px] border border-[#E2E8F0] bg-white p-1">
            {[
              { id: "kanban" as const, label: "Kanban", icon: LayoutGrid },
              { id: "list" as const, label: "List", icon: List },
              { id: "calendar" as const, label: "Calendar", icon: Calendar },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setView(v.id)}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                    view === v.id ? "bg-[#EFF6FF] text-[#1D4ED8]" : "text-[#64748B]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {v.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]"
          >
            <Plus className="h-3.5 w-3.5" />
            Create Task
          </button>
        </div>
      </div>

      {view === "kanban" ? (
        <div className="flex gap-3 overflow-x-auto pb-3">
          {STATUSES.map((status) => {
            const colTasks = tasks.filter((t) => t.status === status);
            return (
              <div
                key={status}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggingId) {
                    moveTaskStatus(draggingId, status, organizerProfile.fullName);
                    showToast({ title: `Task moved to ${status}` });
                    setDraggingId(null);
                  }
                }}
                className="w-[260px] shrink-0 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0F172A]">{status}</span>
                  <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#1D4ED8] shadow-xs">
                    {colTasks.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {colTasks.map((t) => (
                    <div
                      key={t.id}
                      draggable
                      onDragStart={() => setDraggingId(t.id)}
                      onClick={() => setSelected(t)}
                      className="cursor-pointer space-y-2 rounded-xl border border-[#E2E8F0] bg-white p-3.5 shadow-xs transition-colors hover:border-[#1D4ED8]/50"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] text-[#1D4ED8]">{t.id}</span>
                        <ManagementStatusBadge label={t.priority} />
                        {t.overdue ? <ManagementStatusBadge label="Overdue" /> : null}
                      </div>
                      <p className="text-xs font-semibold text-[#0F172A]">{t.title}</p>
                      <p className="text-[11px] text-[#64748B]">{t.assigneeName} · {t.deadline}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : view === "list" ? (
        <ManagementCard className="overflow-x-auto p-4">
          <table className="w-full min-w-[700px] text-left text-xs">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[10px] font-semibold text-[#475569] uppercase">
              <tr>
                <th className="px-3 py-2.5">ID</th>
                <th className="px-3 py-2.5">Task</th>
                <th className="px-3 py-2.5">Assignee</th>
                <th className="px-3 py-2.5">Deadline</th>
                <th className="px-3 py-2.5">Priority</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {tasks.map((t) => (
                <tr key={t.id} className="hover:bg-[#F8FAFC]">
                  <td className="px-3 py-3 font-mono text-[#1D4ED8]">{t.id}</td>
                  <td className="px-3 py-3 font-semibold text-[#0F172A]">
                    <button type="button" onClick={() => setSelected(t)} className="cursor-pointer hover:text-[#1D4ED8]">
                      {t.title}
                    </button>
                  </td>
                  <td className="px-3 py-3 text-[#475569]">{t.assigneeName}</td>
                  <td className="px-3 py-3 font-mono">{t.deadline}</td>
                  <td className="px-3 py-3"><ManagementStatusBadge label={t.priority} /></td>
                  <td className="px-3 py-3"><ManagementStatusBadge label={t.status} /></td>
                  <td className="px-3 py-3">
                    {t.status === "Completed" ? (
                      <button
                        type="button"
                        onClick={() => reopenTask(t.id, organizerProfile.fullName)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E2E8F0] px-2 py-1 text-[11px] font-semibold text-[#C2410C]"
                      >
                        <RotateCcw className="h-3 w-3" />Reopen
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => moveTaskStatus(t.id, "Completed", organizerProfile.fullName)}
                        className="cursor-pointer rounded-lg bg-[#1D4ED8] px-2.5 py-1 text-[11px] font-semibold text-white"
                      >
                        Complete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ManagementCard>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...tasks].sort((a, b) => a.deadline.localeCompare(b.deadline)).map((t) => (
            <ManagementCard key={t.id} className="space-y-2 p-4">
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-[#EFF6FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1D4ED8]">
                  {t.deadline}
                </span>
                <ManagementStatusBadge label={t.status} />
              </div>
              <p className="text-xs font-semibold text-[#0F172A]">{t.title}</p>
              <p className="text-[11px] text-[#64748B]">{t.committee} · {t.assigneeName}</p>
            </ManagementCard>
          ))}
        </div>
      )}

      {/* Create Task Modal */}
      <ManagementModal open={createOpen} onClose={() => setCreateOpen(false)} title="Create Task (Synced with Admin)">
        <form onSubmit={handleCreate} className="space-y-3">
          <ManagementField label="Task Title *">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <ManagementField label="Description">
            <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-[10px] border border-[#CBD5E1] p-2.5 text-xs" />
          </ManagementField>
          <div className="grid grid-cols-2 gap-3">
            <ManagementField label="Committee">
              <select value={form.committee} onChange={(e) => setForm({ ...form, committee: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs">
                {committees.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </ManagementField>
            <ManagementField label="Assignee Type">
              <select value={form.assigneeType} onChange={(e) => setForm({ ...form, assigneeType: e.target.value as "Organizer" | "Volunteer" })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs">
                <option value="Organizer">Organizer</option>
                <option value="Volunteer">Volunteer</option>
              </select>
            </ManagementField>
            <ManagementField label="Assignee Name">
              <input value={form.assigneeName} onChange={(e) => setForm({ ...form, assigneeName: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
            </ManagementField>
            <ManagementField label="Priority">
              <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as OperationsTask["priority"] })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-2 text-xs">
                <option value="Low">Low</option><option value="Normal">Normal</option><option value="High">High</option><option value="Critical">Critical</option>
              </select>
            </ManagementField>
          </div>
          <ManagementField label="Deadline">
            <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="h-9 w-full rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
          </ManagementField>
          <button type="submit" className="w-full cursor-pointer rounded-[10px] bg-[#1D4ED8] py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A]">
            Create &amp; Sync Task
          </button>
        </form>
      </ManagementModal>

      {/* Task Detail Modal */}
      <ManagementModal
        open={Boolean(activeSelected)}
        onClose={() => setSelected(null)}
        title={activeSelected?.title ?? ""}
        description={activeSelected ? `${activeSelected.id} · ${activeSelected.committee}` : ""}
      >
        {activeSelected ? (
          <div className="space-y-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <ManagementStatusBadge label={activeSelected.status} />
              <ManagementStatusBadge label={activeSelected.priority} />
              <select
                aria-label="Update task status"
                value={activeSelected.status}
                onChange={(e) => moveTaskStatus(activeSelected.id, e.target.value as TaskStatus, organizerProfile.fullName)}
                className="h-8 rounded-lg border border-[#CBD5E1] px-2 text-xs"
              >
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <p className="text-[#475569]">{activeSelected.description}</p>
            <div className="space-y-1.5">
              <p className="font-semibold text-[#0F172A]">Checklist</p>
              {activeSelected.checklist.map((ck) => (
                <label key={ck.id} className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#F8FAFC] p-2">
                  <input type="checkbox" checked={ck.done} onChange={() => toggleTaskChecklist(activeSelected.id, ck.id)} className="accent-[#1D4ED8]" />
                  <CheckSquare className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  <span className={ck.done ? "line-through text-[#64748B]" : "text-[#0F172A]"}>{ck.text}</span>
                </label>
              ))}
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-[#0F172A]">Comments</p>
              {activeSelected.comments.map((cm) => (
                <div key={cm.id} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
                  <p className="font-semibold text-[#1D4ED8]">{cm.author} <span className="font-mono text-[10px] font-normal text-[#64748B]">{cm.createdAt}</span></p>
                  <p className="mt-0.5 text-[#0F172A]">{cm.text}</p>
                </div>
              ))}
              <div className="flex gap-2">
                <input value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Add update comment..." className="h-9 flex-1 rounded-[10px] border border-[#CBD5E1] px-3 text-xs" />
                <button
                  type="button"
                  disabled={!commentText.trim()}
                  onClick={() => {
                    addTaskComment(activeSelected.id, organizerProfile.fullName, commentText.trim());
                    setCommentText("");
                  }}
                  className="cursor-pointer rounded-[10px] bg-[#1D4ED8] px-3 py-2 text-xs font-semibold text-white disabled:opacity-45"
                >
                  Post
                </button>
              </div>
            </div>
            {activeSelected.status === "Completed" ? (
              <button
                type="button"
                onClick={() => reopenTask(activeSelected.id, organizerProfile.fullName)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#FED7AA] bg-[#FFF7ED] px-3 py-2 font-semibold text-[#C2410C]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reopen Completed Task
              </button>
            ) : null}
          </div>
        ) : null}
      </ManagementModal>
    </OrganizerShell>
  );
}
