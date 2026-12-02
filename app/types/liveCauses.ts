export type CaseStatus = "active" | "completed";

export interface LiveCase {
  id: number;
  title: string;
  description: string;
  status: CaseStatus;
}
