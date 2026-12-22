"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, Monitor, RotateCcw, Send, Smartphone } from "lucide-react";
import { useCommandStore } from "@/stores/command-store";
import { useUIStore } from "@/stores/ui-store";
import { AdminShell } from "@/components/admin/admin-shell";
import {
  AdminBanner,
  AdminCard,
  AdminIntro,
} from "@/components/admin/admin-primitives";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function AdminWebsiteCmsPage() {
  const {
    cmsSections,
    updateCmsSection,
    moveCmsSection,
    publishCmsSimulation,
    restoreDefaultCms,
  } = useCommandStore();
  const showToast = useUIStore((s) => s.showToast);

  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const sorted = [...cmsSections].sort((a, b) => a.order - b.order);

  const handleImage = (id: string, file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateCmsSection(id, { imageUrl: reader.result });
        showToast({ title: "Local CMS image preview updated" });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AdminShell pageTitle="Website Management (CMS)" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Website CMS" }]}>
      <AdminIntro
        eyebrow="Content Management"
        title="Website CMS (Isolated Draft)"
        description="Reorder sections, toggle visibility, edit copy, and preview desktop vs mobile layouts. Does not mutate the live public website automatically."
        actions={
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setPreviewMode("desktop")}>
              <Monitor className="h-3.5 w-3.5" />Desktop
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setPreviewMode("mobile")}>
              <Smartphone className="h-3.5 w-3.5" />Mobile
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => { restoreDefaultCms(); showToast({ title: "Defaults restored" }); }}>
              <RotateCcw className="h-3.5 w-3.5" />Restore Defaults
            </Button>
            <Button type="button" size="sm" className="bg-[#1D4ED8] text-white hover:bg-[#1E3A8A]" onClick={() => { publishCmsSimulation(); showToast({ title: "CMS publish simulated (Demo)" }); }}>
              <Send className="h-3.5 w-3.5" />Simulate Publish
            </Button>
          </div>
        }
      />
      <AdminBanner message="Separate demo CMS configuration. Public routes stay protected from accidental draft edits." />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-7">
          {sorted.map((sec, idx) => (
            <AdminCard key={sec.id} accent={sec.visible ? "cyan" : "default"} className="space-y-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] text-[#C2410C]">#{sec.order} · {sec.key}</span>
                  <h3 className="mgmt-heading text-sm font-semibold text-[#0F172A]">{sec.label}</h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button type="button" variant="outline" size="sm" disabled={idx === 0} onClick={() => moveCmsSection(sec.id, "up")} aria-label="Move section up">
                    <ArrowUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button type="button" variant="outline" size="sm" disabled={idx === sorted.length - 1} onClick={() => moveCmsSection(sec.id, "down")} aria-label="Move section down">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                  <Button type="button" variant="outline" size="sm" onClick={() => updateCmsSection(sec.id, { visible: !sec.visible })}>
                    {sec.visible ? <Eye className="h-3.5 w-3.5 text-[#1D4ED8]" /> : <EyeOff className="h-3.5 w-3.5 text-[#64748B]" />}
                    {sec.visible ? "Visible" : "Hidden"}
                  </Button>
                </div>
              </div>
              <Input value={sec.heading} onChange={(e) => updateCmsSection(sec.id, { heading: e.target.value })} placeholder="Section heading" />
              <Textarea rows={2} value={sec.body} onChange={(e) => updateCmsSection(sec.id, { body: e.target.value })} />
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <label className="cursor-pointer rounded border border-[#E2E8F0] bg-white px-2.5 py-1 hover:border-[#1D4ED8]">
                  Replace Image Preview
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImage(sec.id, e.target.files?.[0])} />
                </label>
                <select
                  aria-label="Image position"
                  value={sec.imagePosition}
                  onChange={(e) => updateCmsSection(sec.id, { imagePosition: e.target.value as typeof sec.imagePosition })}
                  className="h-8 rounded border border-[#E2E8F0] bg-white px-2 text-xs text-[#0F172A]"
                >
                  <option value="left">Align Left</option>
                  <option value="center">Align Center</option>
                  <option value="right">Align Right</option>
                </select>
                {sec.draftSavedAt ? <span className="font-mono text-[10px] text-[#64748B]">Draft: {sec.draftSavedAt}</span> : null}
              </div>
            </AdminCard>
          ))}
        </div>

        <div className="xl:col-span-5">
          <AdminCard className="sticky top-20 space-y-3 p-4">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#1D4ED8] uppercase">
              Live {previewMode} Layout Preview
            </p>
            <div className={`mx-auto space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 ${previewMode === "mobile" ? "max-w-[300px]" : "w-full"}`}>
              {sorted.filter((s) => s.visible).map((sec) => (
                <div key={sec.id} className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-3">
                  {sec.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={sec.imageUrl} alt="" className="mb-2 h-16 w-full rounded object-cover opacity-75" />
                  ) : null}
                  <p className="font-bold text-xs font-bold text-[#C2410C]">{sec.heading}</p>
                  <p className="mt-1 line-clamp-2 text-[10px] text-[#475569]">{sec.body}</p>
                </div>
              ))}
            </div>
          </AdminCard>
        </div>
      </div>
    </AdminShell>
  );
}
