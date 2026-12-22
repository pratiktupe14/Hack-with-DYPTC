/**
 * SYNTHETIC DEMO PUBLISHED PROBLEM STATEMENTS
 *
 * WARNING: For isolated development preview ONLY (`/preview/missions-published`
 * and `/preview/missions-published/[id]`). NEVER import this file into public
 * `/missions` or `/missions/[id]` routes.
 */
export interface DetailedMissionItem {
  id: string;
  code: string;
  title: string;
  industryPartner: string;
  domain: string;
  techTags: string[];
  summary: string;
  background: string;
  businessProblem: string;
  objectives: string[];
  functionalRequirements: string[];
  technicalRequirements: string[];
  constraints: string[];
  datasets: { label: string; note: string; url: string | null }[];
  expectedDeliverables: string[];
  evaluationCriteria: { criterion: string; weightLabel: string }[];
  resources: { label: string; note: string }[];
  pdfUrl: string | null;
  faqs: { question: string; answer: string }[];
  isSyntheticDemo: true;
}

export const SYNTHETIC_PUBLISHED_MISSIONS: DetailedMissionItem[] = [
  {
    id: "demo-ps-001",
    code: "DEMO-PS-001",
    title: "Synthetic Example: Autonomous Incident Triage Agent",
    industryPartner: "Sample Partner Placeholder (Demo Only)",
    domain: "Cybersecurity",
    techTags: ["Multi-Agent", "RAG", "Guardrails"],
    summary:
      "Clearly marked synthetic demo record showing how a published mission card renders once E-Cell DYPTC releases official challenges.",
    background:
      "This placeholder narrative illustrates layout hierarchy for the background section of a published problem statement.",
    businessProblem:
      "Synthetic scenario: triage teams need structured alert correlation with human-in-the-loop escalation rather than opaque automation.",
    objectives: [
      "Demonstrate multi-step reasoning across synthetic alert logs",
      "Provide auditable approval checkpoints before simulated actions",
      "Keep final decisions explainable to human reviewers",
    ],
    functionalRequirements: [
      "Ingest structured sample event payload",
      "Classify severity with cited evidence",
      "Surface recommended remediation plan",
    ],
    technicalRequirements: [
      "Modular agent orchestration architecture",
      "Structured JSON schema validation between steps",
      "Error handling and fallback reporting",
    ],
    constraints: [
      "Synthetic demo entry — no real organization or dataset attached",
      "Must avoid uncontrolled external side effects",
    ],
    datasets: [
      {
        label: "Sample Dataset Placeholder",
        note: "Actual dataset link will appear only when officially published.",
        url: null,
      },
    ],
    expectedDeliverables: [
      "Working prototype repository",
      "Architecture diagram & slide deck",
      "Short demonstration walkthrough",
    ],
    evaluationCriteria: [
      { criterion: "Agentic Autonomy & Architecture", weightLabel: "Pending final rubric" },
      { criterion: "Safety & Explainability", weightLabel: "Pending final rubric" },
      { criterion: "Technical Execution", weightLabel: "Pending final rubric" },
    ],
    resources: [
      {
        label: "Official Reference Pack",
        note: "Published resources will be attached upon challenge release.",
      },
    ],
    pdfUrl: null,
    faqs: [
      {
        question: "Is this an actual Hack With DYPTC 2027 problem statement?",
        answer:
          "No. This is strictly a synthetic development preview record demonstrating the UI template.",
      },
    ],
    isSyntheticDemo: true,
  },
  {
    id: "demo-ps-002",
    code: "DEMO-PS-002",
    title: "Synthetic Example: Campus Transit Coordination Agent",
    industryPartner: "Sample Mobility Placeholder (Demo Only)",
    domain: "Smart Cities",
    techTags: ["Planning", "Tool Calling", "APIs"],
    summary:
      "Synthetic preview record illustrating domain filtering, industry filtering, and tag chips.",
    background:
      "Layout placeholder representing how multi-domain challenge briefs appear after official publication.",
    businessProblem:
      "Synthetic scenario demonstrating dynamic scheduling coordination under shifting passenger demand.",
    objectives: [
      "Simulate adaptive routing proposals",
      "Present clear schedule explanations for operators",
    ],
    functionalRequirements: [
      "Input scenario constraints",
      "Display proposed dispatch plan with conflict checks",
    ],
    technicalRequirements: [
      "Deterministic validation layer over agent proposals",
      "Clean API contract separation",
    ],
    constraints: [
      "Synthetic demo only — not an official campus schedule or transit commitment",
    ],
    datasets: [
      {
        label: "Placeholder Route Schema",
        note: "No real timings or pickup details included.",
        url: null,
      },
    ],
    expectedDeliverables: [
      "Prototype demo interface",
      "Evaluation summary",
    ],
    evaluationCriteria: [
      { criterion: "Real-world Feasibility", weightLabel: "Pending final rubric" },
      { criterion: "Innovation", weightLabel: "Pending final rubric" },
    ],
    resources: [
      {
        label: "Template Documentation Slot",
        note: "Unassigned until official release.",
      },
    ],
    pdfUrl: null,
    faqs: [
      {
        question: "Can teams submit against this demo ID?",
        answer: "No. Demo entries exist solely inside the isolated development preview.",
      },
    ],
    isSyntheticDemo: true,
  },
  {
    id: "demo-ps-003",
    code: "DEMO-PS-003",
    title: "Synthetic Example: Document Reconciliation Workflow",
    industryPartner: "Sample Operations Placeholder (Demo Only)",
    domain: "FinTech",
    techTags: ["Extraction", "RAG", "Verification"],
    summary:
      "Synthetic preview entry verifying multi-filter combinations across domain, partner, and tech tags.",
    background:
      "Placeholder copy verifying card rhythm, tag wrapping, and detail route rendering.",
    businessProblem:
      "Synthetic example showing structured extraction and mismatch flagging across sample records.",
    objectives: [
      "Highlight discrepancies cleanly with confidence notes",
      "Enable manual override logging",
    ],
    functionalRequirements: [
      "Summary reconciliation table",
      "Flagged exception review queue",
    ],
    technicalRequirements: [
      "Type-safe validation pipeline",
      "Reproducible demo seed inputs",
    ],
    constraints: [
      "Synthetic preview only — no real financial data or partner endorsement",
    ],
    datasets: [
      {
        label: "Synthetic Ledger Slot",
        note: "To be replaced upon official challenge release.",
        url: null,
      },
    ],
    expectedDeliverables: [
      "Source code & setup instructions",
      "Demo presentation deck",
    ],
    evaluationCriteria: [
      { criterion: "Accuracy & Reliability", weightLabel: "Pending final rubric" },
      { criterion: "Presentation Clarity", weightLabel: "Pending final rubric" },
    ],
    resources: [
      {
        label: "Placeholder Resource Link",
        note: "Unassigned until publication.",
      },
    ],
    pdfUrl: null,
    faqs: [
      {
        question: "Why is there no Download PDF button?",
        answer:
          "Download buttons are intentionally hidden unless a verified, real PDF file URL is configured.",
      },
    ],
    isSyntheticDemo: true,
  },
];
