import { LegalDocument } from "@/components/public/legal-document";

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Privacy"
      accentWord="Policy"
      subtitle="Draft Participant Data & Privacy Template"
      sections={[
        {
          heading: "1. Scope & Draft Status",
          body: "This privacy policy outlines the planned structure for Hack With DYPTC 2027. Final binding privacy terms will be published before official registrations open.",
        },
        {
          heading: "2. Planned Data Collection",
          body: "Currently, this frontend platform does not collect, transmit, or store participant personal data in any database. Future registration data categories (such as name, email, institution, and project details) will be itemized here once backend integration is approved.",
        },
        {
          heading: "3. Data Usage & Retention",
          body: "Event-related usage, communication consent, and retention durations are pending institutional review by E-Cell DYPTC and D. Y. Patil Technical Campus.",
        },
        {
          heading: "4. Contact Information",
          body: "Official privacy contact email and grievance officer details are TBA and will be published prior to registration launch.",
        },
      ]}
    />
  );
}
