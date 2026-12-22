import { z } from "zod";

/**
 * Configurable development-only team size limits.
 * Official team size is pending confirmation by E-Cell DYPTC; production
 * registration must remain blocked until final rules are approved.
 */
export const DEV_TEAM_SIZE_CONFIG = {
  min: 2,
  max: 4,
  isOfficialRule: false,
} as const;

export const ALLOWED_PROPOSAL_EXTENSIONS = [".ppt", ".pptx", ".pdf"] as const;
export const MAX_PROPOSAL_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

const safeHttpUrlSchema = z
  .string()
  .trim()
  .refine((val) => {
    if (!val) return true;
    try {
      const parsed = new URL(val);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }, "Enter a valid http:// or https:// URL.");

const requiredSafeHttpUrlSchema = z
  .string()
  .trim()
  .min(1, "URL is required.")
  .refine((val) => {
    try {
      const parsed = new URL(val);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }, "Enter a valid http:// or https:// URL.");

const phoneSchema = z
  .string()
  .trim()
  .regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid 10–15 digit mobile number.");

export const accountStepSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: phoneSchema,
});

export const teamStepSchema = z.object({
  teamName: z.string().trim().min(2, "Team name must be at least 2 characters."),
  collegeName: z.string().trim().min(2, "College name is required."),
  state: z.string().trim().min(2, "State is required."),
  city: z.string().trim().min(2, "City is required."),
  teamSize: z
    .number()
    .int()
    .min(DEV_TEAM_SIZE_CONFIG.min, `Dev preview minimum is ${DEV_TEAM_SIZE_CONFIG.min}.`)
    .max(DEV_TEAM_SIZE_CONFIG.max, `Dev preview maximum is ${DEV_TEAM_SIZE_CONFIG.max}.`),
  domain: z.string().trim().min(1, "Select a proposed domain."),
  problemStatementId: z.string().trim().min(1, "Select a mission placeholder or option."),
});

export const leaderStepSchema = z.object({
  fullName: z.string().trim().min(2, "Leader full name is required."),
  email: z.string().trim().email("Enter a valid leader email."),
  phone: phoneSchema,
  college: z.string().trim().min(2, "College name is required."),
  department: z.string().trim().min(2, "Department is required."),
  academicYear: z.string().trim().min(1, "Select academic year."),
  githubUrl: safeHttpUrlSchema,
  linkedinUrl: safeHttpUrlSchema,
});

export const memberSchema = z.object({
  id: z.string(),
  fullName: z.string().trim().min(2, "Member name is required."),
  email: z.string().trim().email("Enter a valid member email."),
  phone: phoneSchema,
  college: z.string().trim().min(2, "College name is required."),
  department: z.string().trim().min(2, "Department is required."),
  academicYear: z.string().trim().min(1, "Select academic year."),
  githubUrl: safeHttpUrlSchema,
  linkedinUrl: safeHttpUrlSchema,
});

export const proposalStepSchema = z.object({
  projectTitle: z.string().trim().min(4, "Project title must be at least 4 characters."),
  problemStatement: z.string().trim().min(6, "Provide the selected problem statement summary."),
  problemDescription: z.string().trim().min(20, "Provide at least 20 characters describing the problem."),
  proposedSolution: z.string().trim().min(20, "Provide at least 20 characters describing your solution."),
  innovation: z.string().trim().min(10, "Highlight what makes this solution innovative."),
  techStack: z.string().trim().min(3, "List primary technologies (e.g., Python, LangGraph, Next.js)."),
  architecture: z.string().trim().min(15, "Outline the high-level agent architecture."),
  expectedImpact: z.string().trim().min(10, "Describe expected measurable impact."),
  githubRepoUrl: requiredSafeHttpUrlSchema,
  demoVideoUrl: safeHttpUrlSchema,
  optionalTracks: z.array(z.string()),
  attachmentMeta: z
    .object({
      name: z.string(),
      sizeBytes: z.number(),
      mimeType: z.string(),
    })
    .nullable(),
});

export const registrationWizardSchema = z
  .object({
    account: accountStepSchema,
    team: teamStepSchema,
    leader: leaderStepSchema,
    members: z.array(memberSchema),
    proposal: proposalStepSchema,
    rulesAccepted: z.boolean().refine((v) => v === true, {
      message: "You must acknowledge the draft competition rules to complete the demo review.",
    }),
  })
  .superRefine((data, ctx) => {
    const seenEmails = new Set<string>([data.leader.email.toLowerCase()]);
    data.members.forEach((m, idx) => {
      const normalized = m.email.toLowerCase();
      if (seenEmails.has(normalized)) {
        ctx.addIssue({
          code: "custom",
          path: ["members", idx, "email"],
          message: "Duplicate email detected across team leader/members.",
        });
      }
      seenEmails.add(normalized);
    });
  });

export type RegistrationWizardValues = z.infer<typeof registrationWizardSchema>;
export type MemberFormValues = z.infer<typeof memberSchema>;

export function validateProposalFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  const hasAllowedExt = ALLOWED_PROPOSAL_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  if (!hasAllowedExt) {
    return `Invalid file format. Allowed formats: ${ALLOWED_PROPOSAL_EXTENSIONS.join(", ")}.`;
  }
  if (file.size > MAX_PROPOSAL_FILE_BYTES) {
    return `File exceeds the ${(MAX_PROPOSAL_FILE_BYTES / (1024 * 1024)).toFixed(0)} MB limit.`;
  }
  if (file.size === 0) {
    return "Selected file appears to be empty.";
  }
  return null;
}

export const INITIAL_WIZARD_VALUES: RegistrationWizardValues = {
  account: {
    fullName: "",
    email: "",
    phone: "",
  },
  team: {
    teamName: "",
    collegeName: "",
    state: "Maharashtra",
    city: "",
    teamSize: 3,
    domain: "",
    problemStatementId: "TBA-PENDING-RELEASE",
  },
  leader: {
    fullName: "",
    email: "",
    phone: "",
    college: "",
    department: "",
    academicYear: "",
    githubUrl: "",
    linkedinUrl: "",
  },
  members: [],
  proposal: {
    projectTitle: "",
    problemStatement: "",
    problemDescription: "",
    proposedSolution: "",
    innovation: "",
    techStack: "",
    architecture: "",
    expectedImpact: "",
    githubRepoUrl: "",
    demoVideoUrl: "",
    optionalTracks: [],
    attachmentMeta: null,
  },
  rulesAccepted: false,
};
