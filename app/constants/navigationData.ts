import { NavigationData } from "../types/navigation";

export const navigationData: NavigationData = {
  aboutSubmenu: [
    { label: "Our Mission", href: "/about/our-mission" },
    // { label: "Our Team", href: "/about/our-team" },
    { label: "Documents", href: "/about/documents" },
  ],

  programsSubmenu: [
    { label: "Education Support", href: "/programs/education-support",  status: "active", },
    { label: "Healthcare Services", href: "/programs/healthcare-services",  status: "active", },
    { label: "Animal Rahat", href: "/programs/animal-rahat",  status: "active", },
    { label: "Upcomming Programs", href: "/programs/upcomming-programs"}
  //   { label: "Women Empowerment", href: "#",  status: "coming-soon", },
  //   { label: "Community Development", href: "#",  status: "coming-soon", },
  //   { label: "Child Welfare", href: "#",  status: "coming-soon", },
  //   { label: "Environment", href: "#",  status: "coming-soon",},
  ],
}
