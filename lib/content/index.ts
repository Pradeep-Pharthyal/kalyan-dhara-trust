// Typed access to the CMS content in /content (edited via the admin panel at /keystatic).
// JSON files are bundled at build time, so this works in both server and client components.

import settingsJson from "@/content/settings.json";
import pageHeadersJson from "@/content/page-headers.json";
import homeJson from "@/content/home.json";
import aboutJson from "@/content/about.json";
import teamJson from "@/content/team.json";
import programsJson from "@/content/programs.json";
import liveCausesJson from "@/content/live-causes.json";
import faqJson from "@/content/faq.json";
import documentsJson from "@/content/documents.json";
import galleryJson from "@/content/gallery.json";
import donationJson from "@/content/donation.json";

import type { BankDetails, QrData } from "@/app/types/bank";
import type { documentsType } from "@/app/types/documents";
import type { faqType } from "@/app/types/faq";
import type { HeroDetails } from "@/app/types/hero";
import type { HeroSlide } from "@/app/types/heroSlide";
import type { ImpactStat } from "@/app/types/impact";
import type { LiveCase } from "@/app/types/liveCauses";
import type { missionPiller } from "@/app/types/missionPillers";
import type { NavigationData } from "@/app/types/navigation";
import type { Programs } from "@/app/types/program";
import type { TeamMember, Testimonial } from "@/app/types/teamAndTestimonial";
import { getIcon } from "./icons";
import { colorClasses, type ColorName } from "./options";

type Section = { heading: string; description: string };

export type SiteSettings = {
  organizationName: string;
  footerAbout: string;
  shortAddress: string;
  address: string;
  email: string;
  phone: string;
  whatsapp: string;
  mapEmbedUrl: string;
  taxBenefitNotice: string;
  social: { facebook?: string | null; twitter?: string | null; instagram?: string | null; linkedin?: string | null };
};

export const siteSettings = settingsJson as SiteSettings;
export const phoneHref = `tel:${siteSettings.phone.replace(/[^\d+]/g, "")}`;
export const emailHref = `mailto:${siteSettings.email}`;
export const whatsappHref = `https://wa.me/${siteSettings.whatsapp.replace(/\D/g, "")}`;

export const pageHeaders = pageHeadersJson as Record<
  "about" | "programs" | "liveCauses" | "gallery" | "blog" | "contact" | "donate",
  HeroDetails
>;

const home = homeJson as {
  slides: HeroSlide[];
  coreValues: { heading: string; items: { icon: string; title: string; description: string }[] };
  video: Section & { url: string; poster?: string | null };
  programsSection: Section;
  liveCausesSection: Section;
  cta: Section;
};

export const heroSlides = home.slides;
export const coreValuesHeading = home.coreValues.heading;
export const coreValues = home.coreValues.items.map((v) => ({ ...v, icon: getIcon(v.icon) }));
export const homeVideo = home.video;
export const homeProgramsSection = home.programsSection;
export const homeLiveCausesSection = home.liveCausesSection;
export const homeCta = home.cta;

const about = aboutJson as {
  mission: string;
  vision: string;
  story: string[];
  impactStats: ImpactStat[];
  missionPage: { intro: string; pillars: missionPiller[]; closing: string };
};

export const aboutContent = about;
export const impactStats = about.impactStats;
export const missionPillerData = about.missionPage.pillars;

const team = teamJson as { members: TeamMember[]; testimonials: Testimonial[] };
export const teamData = team.members;
export const testimonialsData = team.testimonials;

type ProgramJson = Omit<Programs, "icon" | "color" | "isActive"> & { icon: string; color: string };

export const programsData: Programs[] = (programsJson.items as ProgramJson[]).map((p) => ({
  ...p,
  icon: getIcon(p.icon),
  color: colorClasses[p.color as ColorName] ?? colorClasses.blue,
  isActive: p.status === "active",
}));

export const liveCasesData = (liveCausesJson.items as Omit<LiveCase, "id">[]).map((c, i) => ({ ...c, id: i + 1 }));

export const faqSubheading = faqJson.subheading;
export const faqData = faqJson.items as faqType[];

export const documentsContent = documentsJson as {
  intro: string;
  items: documentsType[];
  transparency: string;
};

export const galleryAlbums = galleryJson.albums as { title: string; images: string[] }[];

const donation = donationJson as { bank: BankDetails; upi: { upiId: string; holderName: string; bankName: string; qrImage?: string | null } };

// Key order controls the order rows appear in on the Donate page.
export const bankDetails: BankDetails = {
  accountName: donation.bank.accountName,
  accountNumber: donation.bank.accountNumber,
  ifsc: donation.bank.ifsc,
  bankName: donation.bank.bankName,
  accountType: donation.bank.accountType,
  branch: donation.bank.branch,
};

export const qrData: QrData = {
  UPI_ID: donation.upi.upiId,
  HOLDER_NAME: donation.upi.holderName,
  BANK_NAME: donation.upi.bankName,
};
export const upiQrImage = donation.upi.qrImage || "/images/donation/upi-qr.png";

export const navigationData: NavigationData = {
  aboutSubmenu: [
    { label: "Our Mission", href: "/about/our-mission" },
    { label: "Documents", href: "/about/documents" },
  ],
  programsSubmenu: [
    ...programsData
      .filter((p) => p.isActive)
      .map((p) => ({ label: p.title, href: `/programs/${p.id}`, status: "active" as const })),
    ...(programsData.some((p) => !p.isActive)
      ? [{ label: "Upcoming Programs", href: "/programs/upcomming-programs" }]
      : []),
  ],
};
