import { LegalDocument } from "@/components/public/legal-document";

export default function TermsPage() {
  return (
    <LegalDocument
      title="Terms &"
      accentWord="Conditions"
      subtitle="Draft Participation Terms Template"
      sections={[
        {
          heading: "1. Participation Conditions",
          body: "Participation eligibility, team size limits, and code-of-conduct requirements for Hack With DYPTC 2027 remain pending final institutional approval.",
        },
        {
          heading: "2. Intellectual Property",
          body: "Intellectual property ownership terms covering open submissions and any confirmed partner-linked problem statements are under review and will be finalized prior to challenge release.",
        },
        {
          heading: "3. Event Changes & Cancellation",
          body: "E-Cell DYPTC and D. Y. Patil Technical Campus reserve the right to publish final schedules, venue guidance, or postponement policies through official announcements.",
        },
        {
          heading: "4. Creative Theme Disclaimer",
          body: "Hack With DYPTC 2027 — Avengers Edition is an independent student-organized event inspired by classic superhero sci-fi aesthetics and is not affiliated with Marvel Entertainment or The Walt Disney Company.",
        },
      ]}
    />
  );
}
