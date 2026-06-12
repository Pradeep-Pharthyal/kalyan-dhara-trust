import type { LucideIcon } from "lucide-react"

export interface ProgramImpact {
  metric: string;
  value: string;
}

export interface Programs {
  id: string;
  title: string;
  icon: LucideIcon;

  /* Card UI */
  description: string;
  detailedDescription: string;
  color: string;

  /* Detail Page */
  image: string;
  mission: string;
  objectives: string[];
  impact: ProgramImpact[];
  donateCardTitle: string;
  donateCardDescription: string;


  isActive: boolean;
  status?: "active" | "coming-soon";
}
