"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import {
  ALL_CHARACTER_THEME_IDS,
  CHARACTER_SPECIFIC_THEME_COUNT,
} from "@/config/theme-resolver";
import { CHARACTER_THEMES } from "@/config/themes";
import { useCharacterTheme } from "@/components/providers/character-theme-provider";
import { useUIStore } from "@/stores/ui-store";
import type { ApplicationStatus } from "@/types/event";
import { PublicShell } from "@/components/layout/public-shell";
import { PageHeader } from "@/components/shared/page-header";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { SearchBar } from "@/components/shared/search-bar";
import { FilterBar } from "@/components/shared/filter-bar";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { EmptyState, ErrorState, LoadingState } from "@/components/shared/states";
import { MetallicHeading } from "@/components/cinematic/metallic-heading";
import { HolographicCard } from "@/components/cinematic/holographic-card";
import { CountdownTimer } from "@/components/cinematic/countdown-timer";
import { AnimatedCounter } from "@/components/cinematic/animated-counter";
import { EnvironmentBackdrop } from "@/components/cinematic/environment-backdrop";
import { THEME_ENVIRONMENTS } from "@/config/environments";
import { CharacterScene } from "@/scenes/core/character-scene";
import { ModelLoadingIndicator } from "@/scenes/core/model-loading-indicator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Modal } from "@/components/ui/modal";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CardSkeleton, TableSkeleton } from "@/components/ui/skeleton-loader";

interface DemoRow {
  id: string;
  code: string;
  name: string;
  domain: string;
  status: ApplicationStatus;
}

const DEMO_ROWS: DemoRow[] = [
  { id: "r1", code: "DEMO-01", name: "Sample Team Alpha", domain: "Agentic AI", status: "Shortlisted" },
  { id: "r2", code: "DEMO-02", name: "Sample Team Nova", domain: "Cybersecurity", status: "Under Review" },
  { id: "r3", code: "DEMO-03", name: "Sample Team Orion", domain: "Healthcare", status: "Registered" },
  { id: "r4", code: "DEMO-04", name: "Sample Team Pulse", domain: "FinTech", status: "Payment Pending" },
  { id: "r5", code: "DEMO-05", name: "Sample Team Vector", domain: "Sustainability", status: "Submitted" },
  { id: "r6", code: "DEMO-06", name: "Sample Team Apex", domain: "Smart Cities", status: "Draft" },
  { id: "r7", code: "DEMO-07", name: "Sample Team Helix", domain: "Education", status: "Waitlisted" },
];

const ALL_STATUSES: ApplicationStatus[] = [
  "Draft",
  "Registered",
  "Submitted",
  "Under Review",
  "Shortlisted",
  "Waitlisted",
  "Not Selected",
  "Payment Pending",
  "Confirmed",
  "Checked In",
  "Completed",
];

const TABLE_COLUMNS: DataTableColumn<DemoRow>[] = [
  { key: "code", header: "Demo Code", sortable: true },
  { key: "name", header: "Sample Team (Local Mock)", sortable: true },
  { key: "domain", header: "Domain", sortable: true },
  {
    key: "status",
    header: "Status",
    sortable: true,
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export default function DesignSystemPreviewPage() {
  const { theme, assetEntry, overrideThemeId, setOverrideThemeId, dualCharacter } =
    useCharacterTheme();
  const showToast = useUIStore((s) => s.showToast);

  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [forceFallback, setForceFallback] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [checked, setChecked] = useState(true);
  const [radioValue, setRadioValue] = useState("online");

  const filteredRows = useMemo(() => {
    return DEMO_ROWS.filter((row) => {
      const matchesFilter = filter === "all" || row.status === filter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        row.name.toLowerCase().includes(q) ||
        row.domain.toLowerCase().includes(q) ||
        row.code.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [search, filter]);

  return (
    <PublicShell>
      <PageHeader
        eyebrow="Isolated Development Preview · Phase 02"
        title="Design System & 3D Infrastructure"
        description={`Interactive sandbox verifying all reusable UI primitives, ${CHARACTER_SPECIFIC_THEME_COUNT} character-specific themes, cinematic shared components, and graceful WebGL fallback architecture. All sample rows below are clearly labeled local demo records.`}
        badgeText="Local Preview Only"
        actions={
          <Button asChild variant="outline" size="sm">
            <Link href="/preview/dashboard-shell">Dashboard Shell Preview</Link>
          </Button>
        }
      />

      <Container className="space-y-16 py-12 sm:py-16">
        {/* 1. Theme Switcher + 3D Scene Verification */}
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Character Theme Provider"
            title={`Active Theme: ${theme.characterName}`}
            description={
              dualCharacter.enabled
                ? `Dual-character configuration active (${dualCharacter.primary} + ${dualCharacter.secondary}). Select any character theme below to verify instant CSS token updates.`
                : `${theme.animationConcept} (${theme.route})`
            }
          />

          <div className="flex flex-wrap gap-2">
            <Button
              variant={overrideThemeId === null ? "gold" : "outline"}
              size="sm"
              onClick={() => setOverrideThemeId(null)}
            >
              Route Default
            </Button>
            {ALL_CHARACTER_THEME_IDS.map((id) => (
              <Button
                key={id}
                variant={theme.id === id && overrideThemeId !== null ? "cinematic" : "secondary"}
                size="sm"
                onClick={() => setOverrideThemeId(id)}
              >
                {CHARACTER_THEMES[id].characterName}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <CharacterScene
                theme={theme}
                assetEntry={assetEntry}
                forceFallback={forceFallback}
                showCaption={true}
                className="aspect-[16/10] min-h-[280px]"
              />
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setForceFallback((v) => !v)}
                >
                  {forceFallback ? "Switch to Live WebGL Procedural" : "Test Static 3D Fallback"}
                </Button>
                <span className="font-mono text-xs text-muted-foreground">
                  Registry GLB status: <strong className="text-platinum-white">{assetEntry.status}</strong> · Source verified: {String(assetEntry.licensing.verified)}
                </span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <HolographicCard className="space-y-4">
                <MetallicHeading as="h3" size="card" variant="theme">
                  {theme.title}
                </MetallicHeading>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Primary", hex: theme.primaryColor },
                    { label: "Secondary", hex: theme.secondaryColor },
                    { label: "Tertiary", hex: theme.tertiaryColor },
                  ].map((swatch) => (
                    <div
                      key={swatch.label}
                      className="rounded-lg border border-border bg-surface-0/70 p-2.5"
                    >
                      <div
                        className="h-8 w-full rounded"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <p className="mt-2 font-mono text-[10px] uppercase text-muted-foreground">
                        {swatch.label}
                      </p>
                      <p className="font-mono text-[11px] text-platinum-white">{swatch.hex}</p>
                    </div>
                  ))}
                </div>
                <div className="relative h-28 overflow-hidden rounded-lg border border-border">
                  <EnvironmentBackdrop
                    environment={THEME_ENVIRONMENTS[theme.id]}
                    accentColor={theme.primaryColor}
                    secondaryColor={theme.secondaryColor}
                    scrim="subtle"
                  />
                  <div className="relative z-10 flex h-full items-center px-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-platinum-white/90">
                      Mapped Environment Backdrop
                    </span>
                  </div>
                </div>
              </HolographicCard>
            </div>
          </div>
        </section>

        {/* 2. Cinematic Components */}
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Cinematic Shared Components"
            title="Countdown, Counters, Headings & Loading"
          />
          <CountdownTimer className="max-w-2xl" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <HolographicCard>
              <p className="font-mono text-[11px] uppercase text-muted-foreground">
                Counter Demo (Target)
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-metallic">
                <AnimatedCounter value={800} suffix="+" />
              </p>
            </HolographicCard>
            <HolographicCard>
              <p className="font-mono text-[11px] uppercase text-muted-foreground">
                TBA Date Handling
              </p>
              <CountdownTimer targetISO={null} label="Registration Window" className="mt-2 p-3" />
            </HolographicCard>
            <ModelLoadingIndicator label="Model Loader Preview" progress={64} />
          </div>
        </section>

        {/* 3. Buttons, Badges, StatusBadges, Tooltip, Dialogs & Toast */}
        <section className="space-y-6">
          <SectionHeading
            eyebrow="Interactive Primitives"
            title="Buttons, Overlays, Badges & Feedback"
          />

          <Card variant="dashboard">
            <CardHeader>
              <CardTitle>Button Variants & Interactive Triggers</CardTitle>
              <CardDescription>All controls are keyboard accessible and functional.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-3">
                <Button variant="cinematic">Cinematic</Button>
                <Button variant="gold">Metallic Gold</Button>
                <Button variant="default">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link">Link</Button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">Open Dialog</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Accessible Dialog Primitive</DialogTitle>
                      <DialogDescription>
                        Supports Escape dismissal, backdrop click, and focus restoration.
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>

                <Button variant="secondary" size="sm" onClick={() => setModalOpen(true)}>
                  Open Modal
                </Button>
                <Modal
                  open={modalOpen}
                  onOpenChange={setModalOpen}
                  title="Reusable Modal Wrapper"
                  description="Built cleanly on Radix Dialog with size variants."
                  footer={<Button onClick={() => setModalOpen(false)}>Close Modal</Button>}
                >
                  <p className="text-sm text-muted-foreground">
                    Modal content scrolls independently without affecting page scroll state.
                  </p>
                </Modal>

                <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
                  Confirmation Dialog
                </Button>
                <ConfirmationDialog
                  open={confirmOpen}
                  onOpenChange={setConfirmOpen}
                  title="Confirm demo action?"
                  description="No real backend data is modified. This demonstrates the confirmation pattern."
                  confirmLabel="Run Demo Toast"
                  onConfirm={() =>
                    showToast({
                      title: "Action confirmed (demo only)",
                      description: "ConfirmationDialog resolved cleanly.",
                    })
                  }
                />

                <Button
                  variant="gold"
                  size="sm"
                  onClick={() =>
                    showToast({
                      title: "Toast notification active",
                      description: "Managed via Zustand UI store with aria-live='polite'.",
                    })
                  }
                >
                  Trigger Toast
                </Button>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="Show tooltip info">
                      <Info className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Accessible Radix Tooltip</TooltipContent>
                </Tooltip>
              </div>

              <div className="space-y-3 border-t border-border pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Badges
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge>Default</Badge>
                  <Badge variant="gold">Gold</Badge>
                  <Badge variant="blue">Blue</Badge>
                  <Badge variant="orange">Orange</Badge>
                  <Badge variant="crimson">Crimson</Badge>
                  <Badge variant="theme">Active Theme</Badge>
                  <Badge variant="neutral">Neutral</Badge>
                </div>
              </div>

              <div className="space-y-3 border-t border-border pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  All 11 Application Status Badges
                </p>
                <div className="flex flex-wrap gap-2">
                  {ALL_STATUSES.map((status) => (
                    <StatusBadge key={status} status={status} />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 4. Form Inputs, Tabs & Accordion */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card variant="dashboard">
            <CardHeader>
              <CardTitle>Form Controls</CardTitle>
              <CardDescription>Input, Textarea, Select, Checkbox & RadioGroup.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="preview-name" className="text-xs font-medium text-platinum-white/90">
                  Team Name (Demo Input)
                </label>
                <Input id="preview-name" placeholder="e.g. Autonomous Builders" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="preview-select" className="text-xs font-medium text-platinum-white/90">
                  Select Track
                </label>
                <Select defaultValue="agentic-ai">
                  <SelectTrigger id="preview-select">
                    <SelectValue placeholder="Choose a track" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="agentic-ai">Agentic AI & Automation</SelectItem>
                    <SelectItem value="cyber">Cybersecurity</SelectItem>
                    <SelectItem value="health">Healthcare</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="preview-textarea" className="text-xs font-medium text-platinum-white/90">
                  Short Summary
                </label>
                <Textarea id="preview-textarea" placeholder="Describe an autonomous agent workflow..." />
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <Checkbox
                  id="preview-check"
                  checked={checked}
                  onCheckedChange={(v) => setChecked(v === true)}
                />
                <label htmlFor="preview-check" className="text-sm text-platinum-white/90">
                  Accessible checkbox ({checked ? "checked" : "unchecked"})
                </label>
              </div>
              <RadioGroup value={radioValue} onValueChange={setRadioValue} className="flex flex-wrap gap-5 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-platinum-white/90">
                  <RadioGroupItem value="online" />
                  Round 1: Online
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-platinum-white/90">
                  <RadioGroupItem value="offline" />
                  Round 2: Offline
                </label>
              </RadioGroup>
            </CardContent>
          </Card>

          <Card variant="dashboard">
            <CardHeader>
              <CardTitle>Tabs & Accordion</CardTitle>
              <CardDescription>Keyboard-navigable disclosure components.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Tabs defaultValue="tab-a">
                <TabsList>
                  <TabsTrigger value="tab-a">Overview</TabsTrigger>
                  <TabsTrigger value="tab-b">Architecture</TabsTrigger>
                  <TabsTrigger value="tab-c">Accessibility</TabsTrigger>
                </TabsList>
                <TabsContent value="tab-a" className="text-sm text-muted-foreground">
                  Tabs preserve ARIA semantics and switch instantly with arrow keys.
                </TabsContent>
                <TabsContent value="tab-b" className="text-sm text-muted-foreground">
                  Powered by unified Radix primitives styled via Tailwind CSS v4 tokens.
                </TabsContent>
                <TabsContent value="tab-c" className="text-sm text-muted-foreground">
                  Focus outlines use high-contrast metallic gold and respect reduced motion.
                </TabsContent>
              </Tabs>

              <Accordion type="single" collapsible className="border-t border-border">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Are real Marvel 3D models loaded?</AccordionTrigger>
                  <AccordionContent>
                    No. All 26 entries in src/config/assets.ts are explicitly marked missing until approved or licensed models are supplied.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Where do registration dates appear?</AccordionTrigger>
                  <AccordionContent>
                    Unfinalized dates are displayed as TBA, and registration status messages belong exclusively on /register.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </section>

        {/* 5. DataTable, SearchBar, FilterBar & Pagination */}
        <section className="space-y-5">
          <SectionHeading
            eyebrow="Data Components · Local Demo Records"
            title="Search, Filters, Sortable Table & Pagination"
          />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search demo teams or domains..."
            />
            <FilterBar
              activeValue={filter}
              onChange={setFilter}
              options={[
                { value: "all", label: "All" },
                { value: "Shortlisted", label: "Shortlisted" },
                { value: "Under Review", label: "Under Review" },
                { value: "Registered", label: "Registered" },
              ]}
            />
          </div>
          <DataTable
            columns={TABLE_COLUMNS}
            data={filteredRows}
            pageSize={4}
            caption="Sample local demo teams table"
          />
        </section>

        {/* 6. States & Skeleton Loaders */}
        <section className="space-y-6">
          <SectionHeading
            eyebrow="System Feedback States"
            title="Loading, Empty, Error & Skeleton Loaders"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <LoadingState />
            <EmptyState
              actionLabel="Reset preview filter"
              onAction={() => {
                setFilter("all");
                setSearch("");
              }}
            />
            <ErrorState
              onRetry={() =>
                showToast({ title: "Retry triggered (demo)", variant: "warning" })
              }
            />
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <CardSkeleton />
            <TableSkeleton rows={3} />
          </div>
        </section>
      </Container>
    </PublicShell>
  );
}
