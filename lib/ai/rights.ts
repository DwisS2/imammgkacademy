import { z } from "zod";

export const rightsAttestationSchema = z.object({
  permittedOperations: z.array(z.enum(["inference", "indexing", "derivative"])).min(1),
  territoryAudience: z.string().trim().min(3).max(500),
  effectiveDate: z.iso.date(),
  reviewDate: z.iso.date(),
  approver: z.string().trim().min(2).max(200),
  deletionDuties: z.string().trim().min(3).max(1_000),
});

export type RightsAttestation = z.infer<typeof rightsAttestationSchema>;

export function assertRightsReadyForIndexing(value: unknown, now = new Date()) {
  const attestation = rightsAttestationSchema.parse(value);
  if (!attestation.permittedOperations.includes("inference") || !attestation.permittedOperations.includes("indexing")) {
    throw new Error("AI_RIGHTS_OPERATIONS_INCOMPLETE");
  }
  if (new Date(attestation.reviewDate) <= new Date(attestation.effectiveDate)) throw new Error("AI_RIGHTS_REVIEW_DATE_INVALID");
  const today = now.toISOString().slice(0, 10);
  if (attestation.effectiveDate > today) throw new Error("AI_RIGHTS_NOT_YET_EFFECTIVE");
  if (attestation.reviewDate <= today) throw new Error("AI_RIGHTS_REVIEW_DUE");
  return attestation;
}

export function rightsPermitOperation(value: unknown, operation: RightsAttestation["permittedOperations"][number]) {
  const parsed = rightsAttestationSchema.safeParse(value);
  return parsed.success && parsed.data.permittedOperations.includes(operation);
}
