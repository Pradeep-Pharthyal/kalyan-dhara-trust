import { collection, config, fields, singleton } from "@keystatic/core";
import { colorOptions, iconOptions } from "./lib/content/options";

// Each section stores its images in its own folder under public/images/,
// so saving one section never touches another section's files.
const image = (folder: string, label: string, description?: string) =>
  fields.image({
    label,
    description,
    directory: `public/images/${folder}`,
    publicPath: `/images/${folder}/`,
  });

const text = (label: string, description?: string) => fields.text({ label, description });
const longText = (label: string, description?: string) =>
  fields.text({ label, description, multiline: true });

const pageHeader = (label: string) =>
  fields.object({ heading: text("Heading"), paragraph: longText("Text") }, { label });

const section = (label: string) =>
  fields.object({ heading: text("Heading"), description: longText("Description") }, { label });

export default config({
  // Local dev edits files on disk; production commits to GitHub (which triggers a Vercel redeploy).
  // Set NEXT_PUBLIC_KEYSTATIC_STORAGE=github locally to run the one-time GitHub App setup.
  storage:
    process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE !== "github"
      ? { kind: "local" }
      : { kind: "github", repo: "Pradeep-Pharthyal/kalyan-dhara-trust" },

  ui: {
    brand: { name: "Kalyan Dhara Trust" },
    navigation: {
      "Site-wide": ["settings", "pageHeaders", "faq"],
      Pages: ["home", "about", "team", "documents", "donation"],
      Work: ["programs", "liveCauses", "gallery", "posts"],
    },
  },

  singletons: {
    settings: singleton({
      label: "Site Settings & Contact",
      path: "content/settings",
      format: { data: "json" },
      schema: {
        organizationName: text("Organization name"),
        footerAbout: longText("Footer: about text"),
        shortAddress: text("Short address", "Shown in the footer"),
        address: text("Full address", "Shown on the Contact page"),
        email: text("Email"),
        phone: text("Phone", "As it should be displayed, e.g. +91 7302016664"),
        whatsapp: text("WhatsApp number", "Digits only with country code, e.g. 917302016664"),
        mapEmbedUrl: text("Google Maps embed URL", "Maps → Share → Embed a map → copy the src link"),
        taxBenefitNotice: longText("80G tax benefit notice"),
        social: fields.object(
          {
            facebook: fields.url({ label: "Facebook" }),
            twitter: fields.url({ label: "Twitter / X" }),
            instagram: fields.url({ label: "Instagram" }),
            linkedin: fields.url({ label: "LinkedIn" }),
          },
          { label: "Social links", description: "Leave empty to hide the icon" }
        ),
      },
    }),

    pageHeaders: singleton({
      label: "Page Headers",
      path: "content/page-headers",
      format: { data: "json" },
      schema: {
        about: pageHeader("About"),
        programs: pageHeader("Programs"),
        liveCauses: pageHeader("Live Causes"),
        gallery: pageHeader("Gallery"),
        blog: pageHeader("Blog"),
        contact: pageHeader("Contact"),
        donate: pageHeader("Donate"),
      },
    }),

    home: singleton({
      label: "Home Page",
      path: "content/home",
      format: { data: "json" },
      schema: {
        slides: fields.array(
          fields.object({
            image: image("home", "Background image"),
            heading: text("Heading"),
            subHeading: text("Sub heading"),
          }),
          { label: "Hero slides", itemLabel: (props) => props.fields.heading.value || "Slide" }
        ),
        coreValues: fields.object(
          {
            heading: text("Heading"),
            items: fields.array(
              fields.object({
                icon: fields.select({ label: "Icon", options: [...iconOptions], defaultValue: "heart" }),
                title: text("Title"),
                description: longText("Description"),
              }),
              { label: "Values", itemLabel: (props) => props.fields.title.value || "Value" }
            ),
          },
          { label: "Core values" }
        ),
        video: fields.object(
          {
            heading: text("Heading"),
            description: longText("Description"),
            url: text(
              "Video URL",
              "Path of a file in /public (e.g. /videos/cow-welfare.mp4) or a direct link to an .mp4 file"
            ),
            poster: image("home", "Poster image"),
          },
          { label: "Video section" }
        ),
        programsSection: section("Programs section"),
        liveCausesSection: section("Live causes section"),
        cta: section("Call to action (bottom banner)"),
      },
    }),

    about: singleton({
      label: "About & Mission",
      path: "content/about",
      format: { data: "json" },
      schema: {
        mission: longText("Our Mission"),
        vision: longText("Our Vision"),
        story: fields.array(longText("Paragraph"), {
          label: "Our story",
          itemLabel: (props) => props.value.slice(0, 60) || "Paragraph",
        }),
        impactStats: fields.array(
          fields.object({ number: text("Number", "e.g. 50,000+"), label: text("Label") }),
          { label: "Impact stats", itemLabel: (props) => `${props.fields.number.value} ${props.fields.label.value}` }
        ),
        missionPage: fields.object(
          {
            intro: longText("Intro"),
            pillars: fields.array(
              fields.object({ title: text("Title"), description: longText("Description") }),
              { label: "Core pillars", itemLabel: (props) => props.fields.title.value || "Pillar" }
            ),
            closing: longText("Closing paragraph"),
          },
          { label: "Our Mission page" }
        ),
      },
    }),

    team: singleton({
      label: "Team & Testimonials",
      path: "content/team",
      format: { data: "json" },
      schema: {
        members: fields.array(
          fields.object({
            name: text("Name"),
            role: text("Role"),
            image: image("team", "Photo", "Optional — a default avatar is used if empty"),
          }),
          { label: "Team members", itemLabel: (props) => props.fields.name.value || "Member" }
        ),
        testimonials: fields.array(
          fields.object({
            name: text("Name"),
            role: text("Role"),
            content: longText("Testimonial"),
            image: image("team", "Photo", "Optional"),
          }),
          { label: "Testimonials", itemLabel: (props) => props.fields.name.value || "Testimonial" }
        ),
      },
    }),

    programs: singleton({
      label: "Programs",
      path: "content/programs",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            id: fields.text({
              label: "URL slug",
              description: "Used in the page address, e.g. education-support → /programs/education-support",
              validation: {
                length: { min: 1 },
                pattern: { regex: /^[a-z0-9-]+$/, message: "Use lowercase letters, numbers and dashes only" },
              },
            }),
            title: text("Title"),
            status: fields.select({
              label: "Status",
              options: [
                { label: "Active", value: "active" },
                { label: "Coming soon", value: "coming-soon" },
              ],
              defaultValue: "active",
            }),
            icon: fields.select({ label: "Icon", options: [...iconOptions], defaultValue: "heart" }),
            color: fields.select({ label: "Card colour", options: colorOptions, defaultValue: "blue" }),
            description: longText("Short description", "Shown on program cards"),
            image: image("programs", "Image"),
            detailedDescription: longText("Full description", "Shown on the program page"),
            mission: longText("Mission"),
            objectives: fields.array(text("Objective"), {
              label: "Objectives",
              itemLabel: (props) => props.value || "Objective",
            }),
            impact: fields.array(
              fields.object({ metric: text("Metric"), value: text("Value", "e.g. 1,000+") }),
              { label: "Impact numbers", itemLabel: (props) => `${props.fields.value.value} ${props.fields.metric.value}` }
            ),
            donateCardTitle: text("Donate card title"),
            donateCardDescription: longText("Donate card text"),
          }),
          {
            label: "Programs",
            itemLabel: (props) =>
              `${props.fields.title.value}${props.fields.status.value === "coming-soon" ? " (coming soon)" : ""}`,
          }
        ),
      },
    }),

    liveCauses: singleton({
      label: "Live Causes",
      path: "content/live-causes",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            title: text("Title"),
            description: longText("Description"),
            status: fields.select({
              label: "Status",
              options: [
                { label: "Active", value: "active" },
                { label: "Completed", value: "completed" },
              ],
              defaultValue: "active",
            }),
          }),
          { label: "Causes", itemLabel: (props) => props.fields.title.value || "Cause" }
        ),
      },
    }),

    faq: singleton({
      label: "FAQ",
      path: "content/faq",
      format: { data: "json" },
      schema: {
        subheading: text("Sub heading"),
        items: fields.array(
          fields.object({ question: text("Question"), answer: longText("Answer") }),
          { label: "Questions", itemLabel: (props) => props.fields.question.value || "Question" }
        ),
      },
    }),

    documents: singleton({
      label: "Documents",
      path: "content/documents",
      format: { data: "json" },
      schema: {
        intro: longText("Intro"),
        items: fields.array(
          fields.object({
            title: text("Title"),
            description: longText("Description"),
            file: fields.file({
              label: "PDF file",
              description: "Leave empty to show “Coming soon”",
              directory: "public/documents",
              publicPath: "/documents/",
            }),
          }),
          { label: "Documents", itemLabel: (props) => props.fields.title.value || "Document" }
        ),
        transparency: longText("Transparency & accountability text"),
      },
    }),

    gallery: singleton({
      label: "Gallery",
      path: "content/gallery",
      format: { data: "json" },
      schema: {
        albums: fields.array(
          fields.object({
            title: text("Album title"),
            images: fields.array(image("gallery", "Photo"), { label: "Photos" }),
          }),
          { label: "Albums", itemLabel: (props) => props.fields.title.value || "Album" }
        ),
      },
    }),

    donation: singleton({
      label: "Donation & Bank Details",
      path: "content/donation",
      format: { data: "json" },
      schema: {
        bank: fields.object(
          {
            accountName: text("Account name"),
            accountNumber: text("Account number"),
            ifsc: text("IFSC"),
            bankName: text("Bank name"),
            accountType: text("Account type"),
            branch: text("Branch"),
          },
          { label: "Bank transfer details" }
        ),
        upi: fields.object(
          {
            upiId: text("UPI ID"),
            holderName: text("Account holder name"),
            bankName: text("Bank name"),
            qrImage: image("donation", "UPI QR code image"),
          },
          { label: "UPI / GPay" }
        ),
      },
    }),
  },

  collections: {
    posts: collection({
      label: "Blog Posts",
      slugField: "title",
      path: "content/blog/*",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        date: fields.date({ label: "Publish date", validation: { isRequired: true } }),
        author: text("Author"),
        category: text("Category"),
        excerpt: longText("Excerpt", "Short summary shown on the blog list"),
        image: image("blog", "Cover image"),
        content: fields.markdoc({
          label: "Content",
          options: { image: { directory: "public/images/blog", publicPath: "/images/blog/" } },
        }),
      },
    }),
  },
});
