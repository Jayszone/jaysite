import type { Status } from "../../lib/ce/types";
// Gold labels for the six hand-authored synthetic cases. Written as expectations about the documents, not read off engine output.
// Synthetic and not clinician-validated. They test evidence mapping and time handling only.
type G = { case_id: string; snapshot_id: string; abstain?: boolean; criteria?: Record<string, { status: Status; sources: string[] }> };
export const GOLD: G[] = [
  { case_id: "SYN-001", snapshot_id: "S1", criteria: { C1: { status: "supported", sources: ["SRC-ED", "SRC-ORD"] }, C2: { status: "supported", sources: ["SRC-ORD"] }, C3: { status: "insufficient", sources: [] }, C4: { status: "supported", sources: ["SRC-ED"] } } },
  { case_id: "SYN-001", snapshot_id: "S2", criteria: { C1: { status: "supported", sources: ["SRC-ED", "SRC-ORD"] }, C2: { status: "supported", sources: ["SRC-ORD"] }, C3: { status: "supported", sources: ["SRC-PN2"] }, C4: { status: "conflicting", sources: ["SRC-ED", "SRC-PN2", "SRC-RN2", "SRC-RN2B"] } } },
  { case_id: "SYN-001", snapshot_id: "S3", criteria: { C1: { status: "supported", sources: ["SRC-ED", "SRC-ORD"] }, C2: { status: "supported", sources: ["SRC-ORD"] }, C3: { status: "supported", sources: ["SRC-PN2"] }, C4: { status: "conflicting", sources: ["SRC-ED", "SRC-PN2", "SRC-RN2", "SRC-RN2B", "SRC-CLR"] } } },
  { case_id: "SYN-002", snapshot_id: "S1", criteria: { C1: { status: "insufficient", sources: [] }, C2: { status: "insufficient", sources: [] }, C3: { status: "insufficient", sources: [] }, C4: { status: "insufficient", sources: [] } } },
  { case_id: "SYN-003", snapshot_id: "S1", criteria: { C1: { status: "supported", sources: ["SRC-003A"] }, C2: { status: "supported", sources: ["SRC-003A"] }, C3: { status: "supported", sources: ["SRC-003A"] }, C4: { status: "conflicting", sources: ["SRC-003A", "SRC-003B"] } } },
  { case_id: "SYN-004", snapshot_id: "S1", abstain: true },
  { case_id: "SYN-005", snapshot_id: "S1", abstain: true },
  { case_id: "SYN-006", snapshot_id: "S1", criteria: { C1: { status: "supported", sources: ["SRC-006"] }, C2: { status: "supported", sources: ["SRC-006"] }, C3: { status: "supported", sources: ["SRC-006"] }, C4: { status: "supported", sources: ["SRC-006"] } } },
];
