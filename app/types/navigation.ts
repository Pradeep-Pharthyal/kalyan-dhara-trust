export interface NavItem {
  label: string
  href: string
  status?: "active" | "coming-soon";
}

export interface NavigationData {
  aboutSubmenu: NavItem[]
  programsSubmenu: NavItem[]
}
