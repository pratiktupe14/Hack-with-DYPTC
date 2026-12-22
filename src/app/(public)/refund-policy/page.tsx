import { LegalDocument } from "@/components/public/legal-document";

export default function RefundPolicyPage() {
  return (
    <LegalDocument
      title="Refund"
      accentWord="Policy"
      subtitle="Draft Fee & Refund Template"
      sections={[
        {
          heading: "1. Proposed Fee Overview",
          body: "Round 1 (Online Preliminary) registration is proposed free. Round 2 (Offline Grand Finale) carries a proposed registration fee of ₹1,600 per shortlisted team. No payments are processed on this frontend-only website.",
        },
        {
          heading: "2. Refund Eligibility",
          body: "Refund eligibility rules, processing timelines, and withdrawal cutoffs are pending approval by E-Cell DYPTC and the institution finance office. No binding refund promises are published yet.",
        },
        {
          heading: "3. Event Cancellation Handling",
          body: "Procedures for fee handling in the event of cancellation or rescheduling will be formally documented before any payment gateway is activated.",
        },
        {
          heading: "4. Payment Support Contact",
          body: "Official billing/refund support contact channels remain TBA.",
        },
      ]}
    />
  );
}
