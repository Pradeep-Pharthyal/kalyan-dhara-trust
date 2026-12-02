// Plain option lists shared by the Keystatic admin config and the site.
// Keep this file free of React/lucide imports so the admin bundle stays small.

export const iconOptions = [
  { label: "Heart", value: "heart" },
  { label: "Shield", value: "shield" },
  { label: "Helping Hand", value: "hand-helping" },
  { label: "Book", value: "book-open" },
  { label: "Graduation Cap", value: "graduation-cap" },
  { label: "Stethoscope", value: "stethoscope" },
  { label: "Paw Print", value: "paw-print" },
  { label: "Users", value: "users" },
  { label: "Briefcase", value: "briefcase" },
  { label: "Trees", value: "trees" },
  { label: "Leaf", value: "leaf" },
  { label: "Home", value: "home" },
  { label: "Baby", value: "baby" },
  { label: "Droplet", value: "droplet" },
  { label: "Utensils", value: "utensils" },
] as const;

export type IconName = (typeof iconOptions)[number]["value"];

// Full class strings are listed here so Tailwind picks them up at build time.
export const colorClasses = {
  blue: "from-blue-500 to-blue-600",
  red: "from-red-500 to-red-600",
  orange: "from-orange-500 to-orange-600",
  pink: "from-pink-500 to-pink-600",
  yellow: "from-yellow-500 to-yellow-600",
  purple: "from-purple-500 to-purple-600",
  green: "from-green-500 to-green-600",
  teal: "from-teal-500 to-teal-600",
} as const;

export type ColorName = keyof typeof colorClasses;

export const colorOptions = (Object.keys(colorClasses) as ColorName[]).map((value) => ({
  label: value[0].toUpperCase() + value.slice(1),
  value,
}));
