import {
  Baby,
  BookOpen,
  Briefcase,
  Droplet,
  GraduationCap,
  HandHelping,
  Heart,
  Home,
  Leaf,
  PawPrint,
  Shield,
  Stethoscope,
  Trees,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "./options";

const icons: Record<IconName, LucideIcon> = {
  heart: Heart,
  shield: Shield,
  "hand-helping": HandHelping,
  "book-open": BookOpen,
  "graduation-cap": GraduationCap,
  stethoscope: Stethoscope,
  "paw-print": PawPrint,
  users: Users,
  briefcase: Briefcase,
  trees: Trees,
  leaf: Leaf,
  home: Home,
  baby: Baby,
  droplet: Droplet,
  utensils: Utensils,
};

export function getIcon(name: string): LucideIcon {
  return icons[name as IconName] ?? Heart;
}
