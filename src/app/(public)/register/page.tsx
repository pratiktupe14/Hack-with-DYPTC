import type { Metadata } from "next";
import { EVENT_CONFIG } from "@/config/event";
import { PublicShell } from "@/components/layout/public-shell";
import { RegistrationComingSoon } from "@/components/registration/registration-coming-soon";
import { RegistrationClosed } from "@/components/registration/registration-closed";
import { RegistrationWizard } from "@/components/registration/registration-wizard";

export const metadata: Metadata = {
  title: "Registration",
  description:
    "Register for Hack With DYPTC 2027 — Avengers Edition (19–20 February 2027, 28 Hours). Default status: Registration Opening Soon.",
};

export default function RegisterPage() {
  const status = EVENT_CONFIG.registrationStatus;

  return (
    <PublicShell>
      {status === "open" ? (
        <RegistrationWizard />
      ) : status === "closed" ? (
        <RegistrationClosed />
      ) : (
        <RegistrationComingSoon />
      )}
    </PublicShell>
  );
}
